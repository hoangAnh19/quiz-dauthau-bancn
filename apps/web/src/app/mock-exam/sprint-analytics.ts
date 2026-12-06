// The site's existing public GA4 stream ID (also used in .env.example).
const measurementId = 'G-90FER2D78P';
const hosts = ['www.onthidauthau.xyz', 'onthidauthau.xyz'];
let sprintTagInitialized = false;

type Gtag = (...args: unknown[]) => void;

export function trackSprintEvent(name: 'sprint_result_view' | 'sprint_interest_click') {
  if (typeof window === 'undefined') return;
  const analyticsWindow = window as Window & { gtag?: Gtag; dataLayer?: unknown[] };
  // Preview/local runs shouldn't create real conversion data.
  if (!hosts.includes(window.location.hostname)) return;
  if (analyticsWindow.gtag && process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID) {
    analyticsWindow.gtag('event', name, { quiz_type: 'mock_exam', experiment: 'study_sprint_30d_v1' });
    return;
  }

  // The production build may not have the optional root GA tag configured.
  // In this case only initialize when a result appears; do not send a page view.
  const queue = analyticsWindow.dataLayer ??= [];
  const gtag: Gtag = analyticsWindow.gtag ?? function () {
    // The Google tag expects the gtag() arguments object in dataLayer.
    // eslint-disable-next-line prefer-rest-params
    queue.push(arguments);
  };
  if (!sprintTagInitialized) {
    sprintTagInitialized = true;
    gtag('js', new Date());
    gtag('config', measurementId, {
      send_page_view: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    });
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
    document.head.append(script);
  }
  gtag('event', name, { send_to: measurementId, quiz_type: 'mock_exam', experiment: 'study_sprint_30d_v1' });
}
