import Script from 'next/script';

// Cloudflare Turnstile bot check. Shown only when TURNSTILE_SITE_KEY is set on the server (the key is public by design);
// without it the forms work as before. The widget adds a hidden "cf-turnstile-response" field to the form it sits in.
export function Turnstile({ siteKey }: { siteKey: string }) {
  if (!siteKey) return null;
  return (
    <>
      <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="afterInteractive" />
      <div className="cf-turnstile ts-box" data-sitekey={siteKey} data-theme="light" data-appearance="always" />
    </>
  );
}
