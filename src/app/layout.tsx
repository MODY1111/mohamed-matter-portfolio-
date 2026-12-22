import type { Metadata, Viewport } from "next";
import { ThemeProvider } from "@/components/ThemeProvider";
import { LanguageProvider } from "@/i18n/LanguageContext";
import BootstrapClient from "@/hooks/BootstrapClient";
import SmoothScroll from "@/hooks/SmoothScroll";
import "./globals.scss";

import { siteUrl } from "@/data/site";

const title = "Mohamed Matter — Product Designer & Design Engineer";
const description =
    "Product Designer & Design Engineer in Abu Dhabi with 5+ years turning complex business requirements into intuitive digital products — government platforms, dashboards, SaaS, fintech, and mobile apps.";

export const metadata: Metadata = {
    metadataBase: new URL(siteUrl),
    title,
    description,
    authors: [{ name: "Mohamed Matter" }],
    alternates: { canonical: "/" },
    // Link previews when the site is shared on LinkedIn, WhatsApp, X, etc.
    openGraph: {
        type: "profile",
        url: "/",
        title,
        description,
        siteName: "Mohamed Matter",
        locale: "en_US",
    },
    twitter: {
        card: "summary_large_image",
        title,
        description,
    },
    // The site ships its own EN/DE/AR; browser auto-translate rewrites DOM
    // nodes React owns and crashes reconciliation (removeChild NotFoundError).
    other: { google: "notranslate" },
    icons: {
        icon: "/assets/images/logo/favicon.svg",
        apple: "/assets/images/logo/favicon.svg",
    },
};

export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    // No maximumScale: blocking pinch-zoom fails WCAG 1.4.4 (Resize Text).
    themeColor: "#0a0a0a",
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en-US" translate="no" suppressHydrationWarning>
            <body>
                <BootstrapClient />
                <LanguageProvider>
                    <SmoothScroll>
                        <ThemeProvider>{children}</ThemeProvider>
                    </SmoothScroll>
                </LanguageProvider>
            </body>
        </html>
    );
}
