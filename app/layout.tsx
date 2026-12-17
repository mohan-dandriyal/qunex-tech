import { HeaderData, SiteData, UiData as copy } from "@/types/template.type";
import { getSiteUrl, getTitleTemplate } from "@/components/common/metadata";
import type { Metadata } from "next";
import localFont from "next/font/local";
import QunexHeader from "@/components/common/QunexHeader";
import QunexFooter from "@/components/common/QunexFooter";
import { MotionRoot } from "@/components/common/client";
import "./globals.css";
import "./codera.css";

const dmSans = localFont({
  src: "./fonts/dm-sans.woff2",
  weight: "100 1000",
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: { default: SiteData.title, template: getTitleTemplate() },
  description: SiteData.description,
  openGraph: { siteName: SiteData.siteName, type: "website" },
};

const header = {
  ...HeaderData,
  homeHref: copy.links.home,
  skipLabel: copy.labels.skip,
  menuLabel: copy.labels.menu,
  navigationLabel: copy.labels.mainNavigation,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang={SiteData.language} className={dmSans.variable}>
      <body>
        <QunexHeader data={header} />
        <main id="main-content" tabIndex={-1}>{children}</main>
        <QunexFooter />
        <MotionRoot />
      </body>
    </html>
  );
}
