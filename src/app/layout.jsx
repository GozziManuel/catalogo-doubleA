import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "../assets/css/App.css";
import DefaultTemplate from "../Layout/DefaultTemplate";
import metadata from "./metadata";

// Next.js requires metadata to be exported from a route layout.
// oxlint-disable-next-line react/only-export-components
export { metadata };

export default function RootLayout({ children }) {
  return (
    <html lang="it">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Petrona:ital,wght@0,100..900;1,100..900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <DefaultTemplate>{children}</DefaultTemplate>
      </body>
    </html>
  );
}
