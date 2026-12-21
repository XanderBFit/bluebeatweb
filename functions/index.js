const fs = require('fs');
const path = require('path');
const { onRequest } = require('firebase-functions/v2/https');

if (process.env.BLUEBEAT_LOAD_LOCAL_ENV === '1' && !process.env.RESEND_API_KEY) {
  const envPath = path.join(__dirname, '.env');
  if (fs.existsSync(envPath)) {
    for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
      if (!line || line.startsWith('#') || !line.includes('=')) continue;
      const idx = line.indexOf('=');
      const key = line.slice(0, idx).trim();
      const val = line.slice(idx + 1).trim();
      if (key && !process.env[key]) process.env[key] = val;
    }
  }
}

const PAGES_DIR = path.join(__dirname, 'pages');

const ROUTE_MAP = {
  '/': 'index',
  '/knoxville-mixing-mastering': 'knoxville-mixing-mastering',
  '/knoxville-recording-studio': 'knoxville-recording-studio',
  '/concert-artist-photography-knoxville': 'concert-artist-photography-knoxville',
  '/photography': 'photography',
  '/about': 'about',
  '/contact': 'contact',
  '/privacy': 'privacy',
};

const LEGACY_REDIRECTS = {
  '/index.html': '/',
  '/knoxville-mixing-mastering.html': '/knoxville-mixing-mastering',
  '/knoxville-recording-studio.html': '/knoxville-recording-studio',
  '/concert-artist-photography-knoxville.html': '/concert-artist-photography-knoxville',
  '/music': '/knoxville-mixing-mastering',
  '/music.html': '/knoxville-mixing-mastering',
  '/photography.html': '/photography',
  '/about.html': '/about',
  '/contact.html': '/contact',
  '/privacy.html': '/privacy',
  '/visuals.html': '/photography',
};

const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Frame-Options': 'SAMEORIGIN',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'Cache-Control': 'no-cache, no-store, must-revalidate',
  'Link':
    '<https://www.bluebeatproductions.com/llms.txt>; rel="alternate"; type="text/markdown", <https://www.bluebeatproductions.com/sitemap.xml>; rel="sitemap"',
};

const fileCache = new Map();

function readPageFile(filename) {
  if (!fileCache.has(filename)) {
    const filePath = path.join(PAGES_DIR, filename);
    if (!fs.existsSync(filePath)) {
      return null;
    }
    fileCache.set(filename, fs.readFileSync(filePath, 'utf8'));
  }
  return fileCache.get(filename);
}

/**
 * RFC 9110 Accept header negotiation between text/markdown and text/html.
 */
function wantsMarkdown(acceptHeader) {
  if (!acceptHeader || typeof acceptHeader !== 'string') return false;

  let mdQ = 0;
  let htmlQ = 0;

  for (const part of acceptHeader.split(',')) {
    const segments = part.trim().split(';');
    const mediaType = (segments[0] || '').trim().toLowerCase();
    if (!mediaType) continue;

    let q = 1.0;
    for (let i = 1; i < segments.length; i++) {
      const [k, v] = segments[i].trim().split('=');
      if (k && k.toLowerCase() === 'q' && v !== undefined) {
        const parsed = Number.parseFloat(v);
        if (!Number.isNaN(parsed)) {
          q = Math.max(0, Math.min(1, parsed));
        }
      }
    }

    if (mediaType === 'text/markdown' || mediaType === 'text/x-markdown') {
      if (q > mdQ) mdQ = q;
    } else if (mediaType === 'text/html' || mediaType === 'application/xhtml+xml') {
      if (q > htmlQ) htmlQ = q;
    }
  }

  return mdQ > 0 && mdQ >= htmlQ;
}

function normalizePath(rawUrl) {
  const pathOnly = String(rawUrl || '/').split('?')[0].split('#')[0] || '/';
  if (pathOnly === '/') return '/';
  return pathOnly.replace(/\/+$/, '') || '/';
}

function sanitizePathForMarkdown(rawPath) {
  return String(rawPath || '/')
    .replace(/[\r\n\t\x00-\x1f\x7f`<>[\]()]/g, '')
    .slice(0, 160);
}

function applyBaseHeaders(res) {
  res.setHeader('Vary', 'Accept');
  for (const [key, value] of Object.entries(SECURITY_HEADERS)) {
    res.setHeader(key, value);
  }
}

function sendBody(req, res, statusCode, contentType, body) {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', contentType);
  res.setHeader('Content-Length', Buffer.byteLength(body, 'utf8'));
  res.end(req.method === 'HEAD' ? undefined : body);
}

function sendJson(req, res, statusCode, payload) {
  sendBody(req, res, statusCode, 'application/json; charset=utf-8', JSON.stringify(payload));
}

function readJsonBody(req, maxBytes = 32768) {
  if (req.body && typeof req.body === 'object') {
    return Promise.resolve(req.body);
  }
  return new Promise((resolve, reject) => {
    let raw = '';
    let size = 0;
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > maxBytes) {
        reject(new Error('Payload too large'));
        req.destroy();
        return;
      }
      raw += chunk.toString('utf8');
    });
    req.on('end', () => {
      if (!raw) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error('Invalid JSON'));
      }
    });
    req.on('error', reject);
  });
}

function sanitizeField(val, maxLen = 1000) {
  return String(val || '').replace(/\r\n/g, '\n').trim().slice(0, maxLen);
}

async function handleContactSubmission(req, res) {
  let body;
  try {
    body = await readJsonBody(req);
  } catch (err) {
    sendJson(req, res, 400, { ok: false, error: err.message || 'Invalid request body' });
    return;
  }

  // Honeypot check: silently accept bot submissions without forwarding
  if (body.website || body.company) {
    sendJson(req, res, 200, { ok: true, id: 'accepted' });
    return;
  }

  const name = sanitizeField(body.name, 160);
  const email = sanitizeField(body.email, 200);
  const phone = sanitizeField(body.phone, 60);
  const projectType = sanitizeField(body.projectType, 120) || 'General Inquiry';
  const selectedTrack = sanitizeField(body.selectedTrack, 160);
  const stemLink = sanitizeField(body.stemLink, 500);
  const details = sanitizeField(body.details, 4000);

  if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !details) {
    sendJson(req, res, 400, {
      ok: false,
      error: 'Please provide your name, a valid email address, and project details.',
    });
    return;
  }

  const inquiryId = `bb_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  const inquiry = {
    id: inquiryId,
    receivedAt: new Date().toISOString(),
    name,
    email,
    phone: phone || null,
    projectType,
    selectedTrack: selectedTrack || null,
    stemLink: stemLink || null,
    details,
  };

  console.info('[CONTACT_INQUIRY]', JSON.stringify(inquiry));

  const deliveries = [];

  if (process.env.RESEND_API_KEY) {
    const fromEmail = process.env.CONTACT_FROM_EMAIL || 'Blue Beat Studio <onboarding@resend.dev>';
    const toEmail = process.env.CONTACT_TO_EMAIL || 'blue@bluebeatproductions.com';
    const smsGatewayEmail = process.env.CONTACT_SMS_EMAIL || '8659992449@tmomail.net';
    const textBody = [
      `New Studio Inquiry (${inquiryId})`,
      `Service: ${projectType}`,
      selectedTrack ? `Reference Track: ${selectedTrack}` : null,
      `Name: ${name}`,
      `Email: ${email}`,
      phone ? `Phone: ${phone}` : null,
      stemLink ? `Stem/Demo Link: ${stemLink}` : null,
      '',
      'Project Details:',
      details,
    ]
      .filter(Boolean)
      .join('\n');

    const smsGatewayBody = [
      `Blue Beat: ${projectType}`,
      `From: ${name} (${email}${phone ? `, ${phone}` : ''})`,
      stemLink ? `Link: ${stemLink}` : null,
      details.slice(0, 220),
    ]
      .filter(Boolean)
      .join(' | ');

    deliveries.push(
      fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `[Blue Beat] ${projectType} — ${name}`,
          text: textBody,
        }),
      }).then((r) => {
        if (!r.ok) throw new Error(`Resend HTTP ${r.status}`);
      })
    );

    if (smsGatewayEmail) {
      deliveries.push(
        fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: fromEmail,
            to: [smsGatewayEmail],
            subject: `Blue Beat: ${projectType}`,
            text: smsGatewayBody,
          }),
        }).then((r) => {
          if (!r.ok) throw new Error(`T-Mobile Gateway HTTP ${r.status}`);
        })
      );
    }
  }

  if (process.env.CONTACT_WEBHOOK_URL) {
    deliveries.push(
      fetch(process.env.CONTACT_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(inquiry),
      }).then((r) => {
        if (!r.ok) throw new Error(`Webhook HTTP ${r.status}`);
      })
    );
  }

  if (process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN && process.env.TWILIO_FROM_NUMBER) {
    const smsTo = process.env.CONTACT_SMS_TO || '+18659992449';
    const smsBody = [
      `Blue Beat Inquiry: ${projectType}`,
      `From: ${name} (${email}${phone ? `, ${phone}` : ''})`,
      stemLink ? `Link: ${stemLink}` : null,
      details.slice(0, 320),
    ]
      .filter(Boolean)
      .join('\n');

    const auth = Buffer.from(
      `${process.env.TWILIO_ACCOUNT_SID}:${process.env.TWILIO_AUTH_TOKEN}`
    ).toString('base64');

    deliveries.push(
      fetch(
        `https://api.twilio.com/2010-04-01/Accounts/${encodeURIComponent(
          process.env.TWILIO_ACCOUNT_SID
        )}/Messages.json`,
        {
          method: 'POST',
          headers: {
            Authorization: `Basic ${auth}`,
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          body: new URLSearchParams({
            To: smsTo,
            From: process.env.TWILIO_FROM_NUMBER,
            Body: smsBody,
          }).toString(),
        }
      ).then((r) => {
        if (!r.ok) throw new Error(`Twilio SMS HTTP ${r.status}`);
      })
    );
  }

  if (process.env.CONTACT_NTFY_TOPIC) {
    const ntfyUrl = process.env.CONTACT_NTFY_TOPIC.startsWith('http')
      ? process.env.CONTACT_NTFY_TOPIC
      : `https://ntfy.sh/${encodeURIComponent(process.env.CONTACT_NTFY_TOPIC)}`;
    deliveries.push(
      fetch(ntfyUrl, {
        method: 'POST',
        headers: {
          Title: `Blue Beat Inquiry: ${projectType}`,
          Priority: 'high',
        },
        body: `${name} (${email}${phone ? `, ${phone}` : ''})\n${details.slice(0, 400)}`,
      }).then((r) => {
        if (!r.ok) throw new Error(`ntfy HTTP ${r.status}`);
      })
    );
  }

  if (deliveries.length > 0) {
    try {
      await Promise.all(deliveries);
    } catch (err) {
      console.error('[CONTACT_DELIVERY_ERROR]', err);
      sendJson(req, res, 502, {
        ok: false,
        error: 'Unable to deliver inquiry right now. Please email blue@bluebeatproductions.com directly.',
      });
      return;
    }
  }

  sendJson(req, res, 200, { ok: true, id: inquiryId });
}

async function handleRequest(req, res) {
  applyBaseHeaders(res);

  const reqPath = normalizePath(req.url);

  if (reqPath === '/api/contact') {
    if (req.method === 'POST') {
      await handleContactSubmission(req, res);
      return;
    }
    res.setHeader('Allow', 'POST');
    sendJson(req, res, 405, { ok: false, error: 'Method Not Allowed' });
    return;
  }

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD');
    sendBody(req, res, 405, 'text/plain; charset=utf-8', 'Method Not Allowed\n');
    return;
  }

  if (Object.prototype.hasOwnProperty.call(LEGACY_REDIRECTS, reqPath)) {
    const target = LEGACY_REDIRECTS[reqPath];
    res.statusCode = 301;
    res.setHeader('Location', target);
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.end(req.method === 'HEAD' ? undefined : `Redirecting to ${target}`);
    return;
  }

  const markdownPreferred = wantsMarkdown(req.headers && req.headers.accept);

  if (Object.prototype.hasOwnProperty.call(ROUTE_MAP, reqPath)) {
    const baseName = ROUTE_MAP[reqPath];
    const ext = markdownPreferred ? 'md' : 'html';
    const ct = markdownPreferred ? 'text/markdown; charset=utf-8' : 'text/html; charset=utf-8';
    const body = readPageFile(`${baseName}.${ext}`);
    sendBody(req, res, 200, ct, body);
    return;
  }

  res.setHeader('X-Robots-Tag', 'noindex');
  if (markdownPreferred) {
    const safePath = sanitizePathForMarkdown(reqPath);
    const mdTemplate = readPageFile('404.md') || '# 404 Not Found\n\nPath `{{PATH}}` does not exist.';
    const md404 = mdTemplate.replace('{{PATH}}', safePath);
    sendBody(req, res, 404, 'text/markdown; charset=utf-8', md404);
    return;
  }

  const html404 =
    readPageFile('404.html') ||
    '<!doctype html><html lang="en"><head><meta charset="utf-8"><title>404 | Blue Beat Productions</title></head><body style="background:#050811;color:#fff;font-family:system-ui,sans-serif;padding:3rem;text-align:center"><h1>404 — Page Not Found</h1><p><a href="/" style="color:#22d3ee">Return to Blue Beat Productions</a></p></body></html>';
  sendBody(req, res, 404, 'text/html; charset=utf-8', html404);
}

exports.handleRequest = handleRequest;
exports.wantsMarkdown = wantsMarkdown;
exports.bluebeatWeb = onRequest(
  {
    region: 'us-central1',
    memory: '256MiB',
    invoker: 'public',
  },
  handleRequest
);
