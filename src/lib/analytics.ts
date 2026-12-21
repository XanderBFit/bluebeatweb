declare global {
  interface Window {
    gtag?: (
      command: 'event' | 'config' | 'js',
      targetOrEvent: string | Date,
      params?: Record<string, string | number | boolean>
    ) => void;
  }
}

export function trackEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>
): void {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') {
    return;
  }
  try {
    window.gtag('event', eventName, params);
  } catch {
    // Non-blocking analytics call
  }
}
