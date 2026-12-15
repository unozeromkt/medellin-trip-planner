import Script from "next/script";

const GTM_ID = "GTM-579WPKWJ";

// El evento "gtm.js" es el que activa los disparadores "All Pages" de GTM.
const DATA_LAYER_INIT = `
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});
`;

export function GoogleTagManager() {
  return (
    <>
      <Script id="gtm-data-layer" strategy="afterInteractive">
        {DATA_LAYER_INIT}
      </Script>
      <Script
        id="gtm-script"
        src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`}
        strategy="afterInteractive"
      />
    </>
  );
}
