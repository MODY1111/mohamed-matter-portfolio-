import type { Metadata, Viewport } from "next";
import "bootstrap/dist/css/bootstrap.min.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { LanguageProvider } from "@/i18n/LanguageContext";
import BootstrapClient from "@/hooks/BootstrapClient";
import SmoothScroll from "@/hooks/SmoothScroll";
import "./globals.scss";

// Absolute base for share-image URLs: Vercel and Netlify both expose the live domain.
const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.URL;

export const metadata: Metadata = {
    ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
    title: "Mohamed Matter — Design Engineer",
    description:
        "Mohamed Matter is a Design Engineer in Abu Dhabi with 5+ years designing and building government, AI, fintech, SaaS, and healthcare products in code.",
    authors: [{ name: "Mohamed Matter" }],
    // Link previews when the site is shared on LinkedIn, WhatsApp, X, etc.
    // On Vercel, Next.js resolves relative URLs against the production domain.
    openGraph: {
        type: "website",
        title: "Mohamed Matter — Design Engineer",
        description:
            "Design Engineer in Abu Dhabi turning complex products into clear experiences across government, AI, fintech, SaaS, and healthcare.",
        siteName: "Mohamed Matter",
    },
    twitter: {
        card: "summary_large_image",
        title: "Mohamed Matter — Design Engineer",
        description:
            "Design Engineer in Abu Dhabi turning complex products into clear experiences.",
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
    maximumScale: 1,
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
