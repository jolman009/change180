// Google Analytics 4 events. The GA4 tag (G-7FZ4YD0V4Q) is loaded in index.html.
//
// Events sent by the site (see them in GA4 under Reports > Engagement > Events;
// mark generate_lead / sign_up / begin_checkout as "key events" to count them
// as conversions):
//   booking_cta_clicked           Book-a-session button clicked
//   quiz_start                    Coaching quiz started
//   quiz_complete                 Last quiz question answered (recommended_package)
//   generate_lead                 Quiz email, contact form or newsletter submitted (lead_source)
//   sign_up                       Newsletter subscription succeeded (method: newsletter)
//   resource_download             Free resource opened on /resources (resource_id)
//   begin_checkout                Premium download "Buy" clicked (item_id)
//   billing_portal_link_requested Billing portal email requested
//
// Never put personal data (names, emails, phone numbers) in event params:
// it breaks Google's terms and the visitor's privacy.

type AnalyticsParams = Record<string, string | number | boolean | null | undefined>;

interface GtagWindow extends Window {
  gtag?: (command: string, eventName: string, params?: AnalyticsParams) => void;
}

export function trackEvent(eventName: string, params?: AnalyticsParams): void {
  if (typeof window === "undefined") return;

  const win = window as GtagWindow;
  if (typeof win.gtag === "function") {
    win.gtag("event", eventName, params);
  }
}
