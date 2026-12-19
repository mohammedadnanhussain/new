import Script from "next/script"

// Container ID is inlined at build time. When it is unset — local dev without
// an .env.local, or a build that forgot to pass the variable — both components
// render nothing, so no tracking script reaches the page.
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID

export function GoogleTagManager({ nonce }: { nonce?: string }) {
  if (!GTM_ID || !/^GTM-[A-Z0-9]+$/.test(GTM_ID)) return null

  return (
    <Script id="gtm-init" nonce={nonce} strategy="afterInteractive">
      {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`}
    </Script>
  )
}

// Must be a direct child of <body>, which is why it is separate from the
// script above rather than bundled into one component.
export function GoogleTagManagerNoScript() {
  if (!GTM_ID || !/^GTM-[A-Z0-9]+$/.test(GTM_ID)) return null

  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
        height="0"
        width="0"
        style={{ display: "none", visibility: "hidden" }}
      />
    </noscript>
  )
}
