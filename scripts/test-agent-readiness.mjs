import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import https from 'node:https';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const rootDir = process.cwd();
const outDir = path.join(rootDir, 'out');
const isLive = process.argv.includes('--live');

const { handleRequest, wantsMarkdown } = require('../functions/index.js');

function checkWantsMarkdownUnitTests() {
  assert.equal(wantsMarkdown('text/markdown'), true);
  assert.equal(wantsMarkdown('text/x-markdown'), true);
  assert.equal(wantsMarkdown('text/markdown, text/html;q=0.9'), true);
  assert.equal(wantsMarkdown('text/html, text/markdown;q=0.8'), false);
  assert.equal(wantsMarkdown('text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8'), false);
  assert.equal(wantsMarkdown('*/*'), false);
  assert.equal(wantsMarkdown('text/markdown;q=0'), false);
  assert.equal(wantsMarkdown(''), false);
  assert.equal(wantsMarkdown(undefined), false);
  console.log('PASS [Unit]: wantsMarkdown() RFC 9110 negotiation tests');
}

function checkStaticCssClasses() {
  const srcCss = fs.readFileSync(path.join(rootDir, 'src/app/globals.css'), 'utf8');
  const tsxFiles = [
    'src/app/layout.tsx',
    'src/app/page.tsx',
    'src/app/knoxville-mixing-mastering/page.tsx',
    'src/app/knoxville-recording-studio/page.tsx',
    'src/app/concert-artist-photography-knoxville/page.tsx',
    'src/app/photography/page.tsx',
    'src/app/about/page.tsx',
    'src/app/contact/page.tsx',
    'src/app/privacy/page.tsx',
    'src/app/not-found.tsx',
    'src/components/StudioDock.tsx',
    'src/components/Hero.tsx',
    'src/components/AwardsBanner.tsx',
    'src/components/Portfolio.tsx',
    'src/components/PhotoLightbox.tsx',
    'src/components/PhotographyArchive.tsx',
    'src/components/AudioReel.tsx',
    'src/components/AboutTheArchitect.tsx',
    'src/components/MusicServices.tsx',
    'src/components/SignatureMoment.tsx',
    'src/components/MusicianProof.tsx',
    'src/components/StudioFAQ.tsx',
    'src/components/Contact.tsx',
  ];
  for (const rel of tsxFiles) {
    const src = fs.readFileSync(path.join(rootDir, rel), 'utf8');
    const tokens = new Set();
    for (const m of src.matchAll(/className=["`]([^"`$]+)["`]/g)) {
      for (const t of m[1].split(/\s+/)) {
        if (t && !t.includes('{') && !t.includes('}')) tokens.add(t);
      }
    }
    const missing = [...tokens].filter(
      (t) => !srcCss.includes('.' + t.replace(/([:/\[\].()#,\!@&%+])/g, '\\$1')) && !srcCss.includes('.' + t)
    );
    assert.equal(missing.length, 0, `Missing CSS classes in ${rel}: ${missing.join(', ')}`);
  }
  console.log(`PASS [CSS]: All ${tsxFiles.length} TSX components have 0 missing CSS classes`);
}

function fetchWithRedirects(url, acceptHeader, redirectsLeft = 5) {
  return new Promise((resolve, reject) => {
    const u = new URL(url);
    const mod = u.protocol === 'https:' ? https : http;
    const req = mod.request(
      u,
      {
        method: 'GET',
        headers: {
          ...(acceptHeader ? { Accept: acceptHeader } : {}),
          'User-Agent': 'BlueBeat-AgentReadiness-Test/1.0',
        },
      },
      (res) => {
        if ([301, 302, 303, 307, 308].includes(res.statusCode) && res.headers.location && redirectsLeft > 0) {
          res.resume();
          const nextUrl = new URL(res.headers.location, u).toString();
          resolve(fetchWithRedirects(nextUrl, acceptHeader, redirectsLeft - 1));
          return;
        }
        let body = '';
        res.setEncoding('utf8');
        res.on('data', (chunk) => {
          body += chunk;
        });
        res.on('end', () => {
          resolve({
            url: u.toString(),
            status: res.statusCode,
            headers: res.headers,
            body,
          });
        });
      }
    );
    req.on('error', reject);
    req.end();
  });
}

function createLocalHostingServer() {
  const mime = {
    '.js': 'application/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.woff2': 'font/woff2',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.webp': 'image/webp',
    '.svg': 'image/svg+xml',
    '.mp3': 'audio/mpeg',
    '.ico': 'image/x-icon',
    '.xml': 'application/xml; charset=utf-8',
    '.txt': 'text/markdown; charset=utf-8',
    '.webmanifest': 'application/manifest+json',
  };

  return http.createServer((req, res) => {
    const reqPath = (req.url || '/').split('?')[0];
    if (reqPath !== '/') {
      const staticPath = path.join(outDir, reqPath.replace(/^\/+/, ''));
      if (fs.existsSync(staticPath) && fs.statSync(staticPath).isFile()) {
        const ext = path.extname(staticPath);
        const ct =
          reqPath === '/robots.txt' ? 'text/plain; charset=utf-8' : mime[ext] || 'application/octet-stream';
        res.writeHead(200, {
          'Content-Type': ct,
          Vary: 'Accept',
          'X-Content-Type-Options': 'nosniff',
        });
        fs.createReadStream(staticPath).pipe(res);
        return;
      }
    }
    handleRequest(req, res);
  });
}

function assertVaryIncludesAccept(headers, label) {
  const vary = String(headers.vary || '');
  const tokens = vary.toLowerCase().split(',').map((s) => s.trim());
  assert.ok(tokens.includes('accept'), `${label}: expected Vary to include Accept, got "${vary}"`);
}

function assertSequentialHeadings(bodyHtml, label) {
  const headings = [...bodyHtml.matchAll(/<(h[1-6])[^>]*>([\s\S]*?)<\/\1>/gi)].map((m) => ({
    level: Number.parseInt(m[1][1], 10),
    text: m[2].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(),
  }));
  assert.ok(headings.length >= 1, `${label}: expected at least 1 heading`);
  assert.equal(headings[0].level, 1, `${label}: first heading must be H1, got H${headings[0].level}`);
  for (let i = 1; i < headings.length; i++) {
    assert.ok(
      headings[i].level <= headings[i - 1].level + 1,
      `${label}: heading skip H${headings[i - 1].level} -> H${headings[i].level} ("${headings[i].text}")`
    );
  }
}

async function runSuite(baseUrls) {
  for (const baseUrl of baseUrls) {
    console.log(`\n=== Auditing ${baseUrl} ===`);

    // 1. Agent-friendly 404s (Markdown + HTML)
    const nfMd = await fetchWithRedirects(`${baseUrl}/some-path-that-does-not-exist`, 'text/markdown');
    assert.equal(nfMd.status, 404, `Expected 404 for unknown path (Markdown), got ${nfMd.status}`);
    assert.ok(
      String(nfMd.headers['content-type']).toLowerCase().includes('text/markdown'),
      `404 Markdown Content-Type invalid: ${nfMd.headers['content-type']}`
    );
    assertVaryIncludesAccept(nfMd.headers, '404 Markdown');
    assert.ok(nfMd.body.trim().length >= 50, '404 Markdown body too short');
    assert.ok(nfMd.body.includes('/llms.txt') && nfMd.body.includes('/sitemap.xml'), '404 Markdown missing recovery links');

    const nfHtml = await fetchWithRedirects(`${baseUrl}/some-path-that-does-not-exist`, 'text/html');
    assert.equal(nfHtml.status, 404, `Expected 404 for unknown path (HTML), got ${nfHtml.status}`);
    assert.ok(
      String(nfHtml.headers['content-type']).toLowerCase().includes('text/html'),
      `404 HTML Content-Type invalid: ${nfHtml.headers['content-type']}`
    );
    assertVaryIncludesAccept(nfHtml.headers, '404 HTML');
    console.log('PASS [1/9]: Agent-friendly 404s (HTTP 404 + Markdown & HTML bodies + Vary: Accept)');

    // 2, 3, 4, 7, 8, 9 across /, service pages, /photography, /about, /contact, /privacy
    for (const route of [
      '/',
      '/knoxville-mixing-mastering',
      '/knoxville-recording-studio',
      '/concert-artist-photography-knoxville',
      '/photography',
      '/about',
      '/contact',
      '/privacy',
    ]) {
      const target = route === '/' ? `${baseUrl}/` : `${baseUrl}${route}`;

      // 3a: Markdown negotiation
      const mdRes = await fetchWithRedirects(target, 'text/markdown');
      assert.equal(mdRes.status, 200, `${route} Markdown returned ${mdRes.status}`);
      assert.ok(
        String(mdRes.headers['content-type']).toLowerCase().includes('text/markdown'),
        `${route} Markdown Content-Type wrong: ${mdRes.headers['content-type']}`
      );
      assertVaryIncludesAccept(mdRes.headers, `${route} Markdown`);
      assert.ok(mdRes.body.trim().length >= 800, `${route} Markdown body too short (${mdRes.body.length})`);
      assert.ok(!mdRes.body.trim().startsWith('<!DOCTYPE'), `${route} Markdown leaked HTML doctype`);

      // 3b & 2: HTML negotiation & raw content without JS
      const htmlRes = await fetchWithRedirects(target, 'text/html');
      assert.equal(htmlRes.status, 200, `${route} HTML returned ${htmlRes.status}`);
      assert.ok(
        String(htmlRes.headers['content-type']).toLowerCase().includes('text/html'),
        `${route} HTML Content-Type wrong: ${htmlRes.headers['content-type']}`
      );
      assertVaryIncludesAccept(htmlRes.headers, `${route} HTML`);

      const bodyMatch = htmlRes.body.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
      const bodyHtml = bodyMatch ? bodyMatch[1] : htmlRes.body;
      const plainText = bodyHtml
        .replace(/<script[\s\S]*?<\/script>/gi, ' ')
        .replace(/<style[\s\S]*?<\/style>/gi, ' ')
        .replace(/<[^>]+>/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
      assert.ok(plainText.length >= 1500, `${route} raw HTML text too short: ${plainText.length}`);
      assertSequentialHeadings(bodyHtml, route);

      // 8: Metadata completeness
      const expectedCanonical = route === '/' ? 'https://www.bluebeatproductions.com' : `https://www.bluebeatproductions.com${route}`;
      assert.ok(htmlRes.body.includes('<html lang="en"'), `${route} missing <html lang="en">`);
      assert.ok(htmlRes.body.includes(`href="${expectedCanonical}"`), `${route} missing canonical ${expectedCanonical}`);
      assert.ok(
        htmlRes.body.includes('property="og:image"') &&
          htmlRes.body.includes('https://www.bluebeatproductions.com/og-image.png'),
        `${route} missing og:image`
      );
      assert.ok(htmlRes.body.includes('property="og:type"'), `${route} missing og:type`);
      assert.ok(htmlRes.body.includes('name="is-agentic-site-type" content="business"'), `${route} missing site type meta`);
      assert.ok(
        htmlRes.body.includes('https://www.googletagmanager.com/gtag/js?id=G-VX4P7JR553') &&
          htmlRes.body.includes("gtag('config', 'G-VX4P7JR553')"),
        `${route} missing Google Analytics tag G-VX4P7JR553`
      );

      // 4 & 7: JSON-LD structured data
      const ldMatches = [...htmlRes.body.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)];
      assert.ok(ldMatches.length >= 1, `${route} missing JSON-LD`);
      const ldParsed = JSON.parse(ldMatches[0][1]);
      const ldStr = JSON.stringify(ldParsed);
      if (route === '/') {
        assert.ok(ldStr.includes('"LocalBusiness"') && ldStr.includes('"Organization"'), 'Home JSON-LD missing LocalBusiness/Organization');
        assert.ok(ldStr.includes('"ContactPoint"') && ldStr.includes('"PostalAddress"'), 'Home JSON-LD missing contactPoint/address');
        assert.ok(ldStr.includes('"75.00"') && ldStr.includes('"FAQPage"'), 'Home JSON-LD missing Offer/FAQPage');
        assert.ok(ldStr.includes('"301 Cheshire Dr NW #110"') && !ldStr.includes('Suite 110'), 'Home JSON-LD address mismatch');
        const graph = Array.isArray(ldParsed['@graph']) ? ldParsed['@graph'] : [];
        const founderNode = graph.find((n) => n['@type'] === 'Person');
        assert.ok(founderNode && founderNode.name === 'Alexander Blue', 'Home JSON-LD founder must be Alexander Blue');
      } else {
        assert.ok(ldStr.includes('"BreadcrumbList"'), `${route} JSON-LD missing BreadcrumbList`);
      }
    }
    console.log('PASS [2,3,4,7,8,9/9]: No-JS content, Markdown negotiation + Vary: Accept, JSON-LD, Metadata & Trust anchors');

    // 5: Agent instruction / llms.txt
    const llms = await fetchWithRedirects(`${baseUrl}/llms.txt`, 'text/markdown');
    assert.equal(llms.status, 200);
    assert.ok(String(llms.headers['content-type']).toLowerCase().includes('text/markdown'), `/llms.txt CT: ${llms.headers['content-type']}`);
    assert.ok(llms.body.includes('## When to Use Blue Beat Productions'), '/llms.txt missing When to Use guidance');
    console.log('PASS [5/9]: /llms.txt agent instruction & when-to-use guidance');

    // 6: Sitemap exists
    const sm = await fetchWithRedirects(`${baseUrl}/sitemap.xml`, 'application/xml');
    assert.equal(sm.status, 200);
    assert.ok(String(sm.headers['content-type']).toLowerCase().includes('application/xml'), `/sitemap.xml CT: ${sm.headers['content-type']}`);
    assert.ok(Buffer.byteLength(sm.body) < 50 * 1024 * 1024);
    for (const loc of [
      '<loc>https://www.bluebeatproductions.com</loc>',
      '<loc>https://www.bluebeatproductions.com/knoxville-mixing-mastering</loc>',
      '<loc>https://www.bluebeatproductions.com/knoxville-recording-studio</loc>',
      '<loc>https://www.bluebeatproductions.com/concert-artist-photography-knoxville</loc>',
      '<loc>https://www.bluebeatproductions.com/photography</loc>',
      '<loc>https://www.bluebeatproductions.com/about</loc>',
      '<loc>https://www.bluebeatproductions.com/contact</loc>',
      '<loc>https://www.bluebeatproductions.com/privacy</loc>',
    ]) {
      assert.ok(sm.body.includes(loc), `sitemap.xml missing ${loc}`);
    }
    assert.match(sm.body, /<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/, 'sitemap.xml missing dynamic ISO lastmod');
    console.log('PASS [6/9]: /sitemap.xml valid XML with canonical URLs and lastmod');

    const rb = await fetchWithRedirects(`${baseUrl}/robots.txt`, 'text/plain');
    assert.equal(rb.status, 200);
    for (const bot of ['Googlebot', 'Bingbot', 'OAI-SearchBot', 'Claude-SearchBot']) {
      assert.ok(rb.body.includes(bot), `robots.txt missing crawler ${bot}`);
    }
    assert.ok(rb.body.includes('Disallow: /api/'), 'robots.txt missing Disallow: /api/');
    console.log('PASS [Robots]: /robots.txt allows Googlebot, Bingbot, OAI-SearchBot, Claude-SearchBot and disallows /api/');

    if (!isLive) {
      for (const route of [
        'knoxville-mixing-mastering',
        'knoxville-recording-studio',
        'concert-artist-photography-knoxville',
        'photography',
        'about',
        'contact',
        'privacy',
      ]) {
        const rsc = await fetchWithRedirects(`${baseUrl}/${route}/__next.${route}.__PAGE__.txt`);
        assert.equal(rsc.status, 200, `Expected 200 for /${route}/__next.${route}.__PAGE__.txt`);
      }
      const legacyVisuals = await fetchWithRedirects(`${baseUrl}/visuals.html`, 'text/html');
      assert.equal(legacyVisuals.status, 200, 'Expected /visuals.html redirect to land on 200 /photography');
      assert.ok(legacyVisuals.url.endsWith('/photography'), `Expected /visuals.html to redirect to /photography, got ${legacyVisuals.url}`);
      const legacyMusic = await fetchWithRedirects(`${baseUrl}/music`, 'text/html');
      assert.equal(legacyMusic.status, 200, 'Expected /music redirect to land on 200 /knoxville-mixing-mastering');
      assert.ok(
        legacyMusic.url.endsWith('/knoxville-mixing-mastering'),
        `Expected /music to redirect to /knoxville-mixing-mastering, got ${legacyMusic.url}`
      );
      console.log('PASS [RSC & Redirects]: Dotted __PAGE__.txt aliases, /visuals.html -> /photography, and /music -> /knoxville-mixing-mastering return 200');

      const postJson = (payload) =>
        new Promise((resolve, reject) => {
          const u = new URL(`${baseUrl}/api/contact`);
          const data = JSON.stringify(payload);
          const req = http.request(
            u,
            {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'Content-Length': Buffer.byteLength(data),
              },
            },
            (res) => {
              let body = '';
              res.setEncoding('utf8');
              res.on('data', (c) => (body += c));
              res.on('end', () => resolve({ status: res.statusCode, body: JSON.parse(body) }));
            }
          );
          req.on('error', reject);
          req.write(data);
          req.end();
        });

      const getApi = await fetchWithRedirects(`${baseUrl}/api/contact`);
      assert.equal(getApi.status, 405, 'GET /api/contact should return 405');

      const badPost = await postJson({ name: '', email: 'bad', details: '' });
      assert.equal(badPost.status, 400, 'Invalid POST /api/contact should return 400');

      const botPost = await postJson({ name: 'Bot', email: 'bot@example.com', details: 'spam', company: 'spamco' });
      assert.equal(botPost.status, 200);
      assert.equal(botPost.body.ok, true);

      const goodPost = await postJson({
        name: 'Test Artist',
        email: 'artist@example.com',
        projectType: 'Mastering ($75/Track)',
        details: 'Master 1 stereo WAV track.',
      });
      assert.equal(goodPost.status, 200);
      assert.equal(goodPost.body.ok, true);
      assert.ok(String(goodPost.body.id).startsWith('bb_'), 'Valid POST should return inquiry id');
      console.log('PASS [API]: /api/contact validation, honeypot, and submission tests');
    }
  }
}

async function main() {
  checkWantsMarkdownUnitTests();
  checkStaticCssClasses();

  if (isLive) {
    await runSuite(['https://www.bluebeatproductions.com', 'https://bluebeatproductions.com']);
    console.log('\nALL LIVE AGENT READINESS & SEO CHECKS PASSED.');
    return;
  }

  const server = createLocalHostingServer();
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const port = server.address().port;
  try {
    await runSuite([`http://127.0.0.1:${port}`]);
    console.log('\nALL LOCAL AGENT READINESS & SEO CHECKS PASSED.');
  } finally {
    await new Promise((r) => server.close(r));
  }
}

main().catch((err) => {
  console.error('TEST FAILED:', err);
  process.exit(1);
});
