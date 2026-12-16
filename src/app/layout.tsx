import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "@fontsource-variable/bricolage-grotesque/wdth.css";
import "./globals.css";
import { site } from "@/data/site";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Loader } from "@/components/Loader";
import { Cursor } from "@/components/Cursor";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Background } from "@/components/Background";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Spotlight } from "@/components/Spotlight";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  // title: { default: site.title, template: `%s | ${site.name}` },
  // description: site.description,
  title: "Bipul Mondal | Full Stack Developer",
  description:
    "Portfolio of Bipul Mondal, a Computer Science student and Full Stack Developer.",
  verification: {
    google: "b7C2YcOktkVCnRljShz4VIBwcg06bj38JVInk2atSUE",
  },
  applicationName: `${site.name} portfolio`,
  authors: [{ name: site.name, url: site.url }],
  keywords: [
    "Bipul Mondal",
    "full stack developer",
    "Next.js",
    "React",
    "TypeScript",
    "Node.js",
    "MongoDB",
    "RAG",
    "portfolio",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: `${site.name} portfolio`,
    title: site.title,
    description: site.description,
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f3ed" },
    { media: "(prefers-color-scheme: dark)", color: "#070914" },
  ],
  colorScheme: "dark light",
};

// Runs before paint: skip the loader if it already played in this tab session.
const seenScript = `try{if(sessionStorage.getItem("bm-loaded")==="1")document.documentElement.setAttribute("data-seen","1")}catch(e){}`;

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  url: site.url,
  email: `mailto:${site.email}`,
  sameAs: [site.github, site.linkedin],
  alumniOf: { "@type": "CollegeOrUniversity", name: site.university },
  knowsAbout: ["Full stack web development", "Next.js", "Node.js", "MongoDB", "Machine learning"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${GeistSans.variable} ${GeistMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: seenScript }} />
        <noscript>
          <style>{`.loader{display:none!important}.hero-in{opacity:1!important;animation:none!important}.char-in{transform:none!important;animation:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <ThemeProvider>
          <a
            href="#main"
            className="sr-only z-[100] rounded-full bg-fg px-4 py-2 text-bg focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
          >
            Skip to content
          </a>
          <Loader />
          <Background />
          <SmoothScroll />
          <Spotlight />
          <ScrollProgress />
          <Cursor />
          {children}
        </ThemeProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </body>
    </html>
  );
}
