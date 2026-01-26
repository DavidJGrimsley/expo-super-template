/* html-validate-disable require-apple-touch-icon */
import { ScrollViewStyleReset } from 'expo-router/html';
import { type PropsWithChildren } from 'react';

export default function Root({ children }: PropsWithChildren) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="color-scheme" content="light dark" />
        <link rel="apple-touch-icon" sizes="180x180" href="/icons/pwa-180x180.svg" />

        {/* Default SEO Meta Tags */}
        <meta name="author" content="TemplateApp" />
        <meta name="robots" content="index, follow" />
        <meta name="googlebot" content="index, follow" />

        {/* PWA */}
        <link rel="manifest" href="/manifest.webmanifest" />
        <meta name="mobile-web-app-capable" content="yes" />

        {/* Google Fonts (web). Native uses local fonts via expo-font. */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Londrina+Shadow&family=Noto+Sans+Display:ital,wght@0,100..900;1,100..900&family=Noto+Sans+Mono:wght@100..900&family=Noto+Sans:ital,wght@0,100..900;1,100..900&family=Noto+Serif+Display:ital,wght@0,100..900;1,100..900&family=Noto+Serif:ital,wght@0,100..900;1,100..900&display=swap"
        />

        {/* Ensure background color matches theme while hydrating */}
        <style dangerouslySetInnerHTML={{ __html: responsiveBackground }} />
        <ScrollViewStyleReset />
      </head>
      <body>{children}</body>
    </html>
  );
}

const responsiveBackground = `
html, body, #root, #app, #expo-root {
  background-color: #E9DDEE;
  height: 100%;
  min-height: 100%;
  min-height: 100svh;
  width: 100%;
  margin: 0;
  padding: 0;
}
body {
  overflow-x: hidden;
  overscroll-behavior: none;
}
@media (prefers-color-scheme: dark) {
  html, body, #root, #app, #expo-root {
    background-color: #20182D;
  }
}
`;