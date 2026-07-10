import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { DeferredAnalytics } from "@/components/deferred-analytics";
import { buildOgImageMetadata } from "@/lib/og-social";
import {
  POSITIONING_JOB_TITLE,
  SITE_ENTITY_SHORT_TAGLINE,
} from "@/lib/site-positioning";
import { SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/site";
import { cn } from "@/lib/utils";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const defaultTitle = `${SITE_NAME} — ${POSITIONING_JOB_TITLE}`;
const ogImage = buildOgImageMetadata();

const themeFlashScript = `(function(){try{var t=localStorage.getItem("theme");var d=window.matchMedia("(prefers-color-scheme: dark)").matches;var dark=t==="dark"||(t==="light"?false:t==="system"?d:false);document.documentElement.classList.toggle("dark",dark);}catch(e){}})();`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: defaultTitle,
    template: `%s — ${SITE_NAME}`,
  },
  description: SITE_TAGLINE,
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "profile",
    locale: "en_GB",
    siteName: SITE_NAME,
    title: defaultTitle,
    description: SITE_ENTITY_SHORT_TAGLINE,
    url: SITE_URL,
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: SITE_ENTITY_SHORT_TAGLINE,
    images: [ogImage.url],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-GB"
      suppressHydrationWarning
      className={cn("h-full", "antialiased", inter.variable, "font-sans")}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: themeFlashScript,
          }}
        />
      </head>
      <body className="min-h-screen min-w-0 overflow-x-clip">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <TooltipProvider>{children}</TooltipProvider>
          <DeferredAnalytics />
        </ThemeProvider>
      </body>
    </html>
  );
}
