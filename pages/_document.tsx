import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  // Keep the shared document shell minimal; route-specific metadata belongs in next/head.
  return (
    <Html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <Head>
        <meta charSet="UTF-8" />
        {/* Apply the saved theme before the page paints to avoid a light/dark theme flash. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(() => {
              const theme = localStorage.getItem('portfolio-theme');
              if (theme === 'light' || theme === 'dark') {
                document.documentElement.setAttribute('data-theme', theme);
              }
            })();`,
          }}
        />
        {/* Preconnects reduce the cost of loading the shared font stylesheet. */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <meta name="description" content="Portfolio of Ogbeide Samuel Ilerioluwakiye — Front-End Developer from Nigeria." />
        <meta name="theme-color" content="#0a0f1e" />
      </Head>
      {/* Next.js renders each route inside Main and injects its client scripts through NextScript. */}
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
