import "./globals.css";
import { GoogleAnalytics, GoogleTagManager  } from '@next/third-parties/google';
import JsonLdOrganization from "@/helpers/organization";
import JsonLdWebsite from "@/helpers/website";
import JsonLdBreadcrumbList from "@/helpers/breadcrump";
import Footer from "@/components/themes/footer";
import Header from "@/components/themes/header";


export default function RootLayout({ children }) {

  return (
    <html lang="en">
      <GoogleTagManager gtmId="GTM-KBFRW785" />
      <head>
        <JsonLdOrganization />
        <JsonLdWebsite />
        <JsonLdBreadcrumbList />
      </head>
      <body>
        <Header/>
        {children}
        <Footer />
        <GoogleAnalytics gaId="G-6MSKF8MV0C" />
      </body>
    </html>
  );
}