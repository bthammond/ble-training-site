"use client";

import { useEffect, useState } from "react";
import Script from "next/script";

const GA_ID = "G-1JGH1MD3XZ";

/** Fired by CookieConsent when the visitor clicks Accept. */
export const CONSENT_ACCEPTED_EVENT = "ble-cookie-consent-accepted";

function hasAccepted(): boolean {
  return /(?:^|; )ble_cookie_consent=accepted(?:;|$)/.test(document.cookie);
}

/**
 * Google Analytics (GA4), loaded only after the visitor accepts cookies.
 * Until then (and if they decline) nothing is requested from Google and no
 * _ga cookies are set — this is what the Cookie Policy promises.
 */
export default function GoogleAnalytics() {
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    if (hasAccepted()) setAllowed(true);
    const onAccept = () => setAllowed(true);
    window.addEventListener(CONSENT_ACCEPTED_EVENT, onAccept);
    return () => window.removeEventListener(CONSENT_ACCEPTED_EVENT, onAccept);
  }, []);

  if (!allowed) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA_ID}');
        `}
      </Script>
    </>
  );
}
