import type { Metadata } from "next";

// Production URL. Set NEXT_PUBLIC_SITE_URL in Vercel when you add a custom
// domain (for example https://antonysabu.dev) and this updates everywhere:
// canonical URLs, Open Graph, the sitemap and robots.txt.
const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://antonysabu.vercel.app";

export const siteConfig = {
  name: "Antony Sabu",
  description:
    "Final-year cyber security student focused on threat detection, incident response, and digital forensics.",
  url: SITE_URL,
  // Generated at build time by app/opengraph-image.tsx
  ogImage: "/opengraph-image",
  creator: "@antonysabu1",
  authors: [
    {
      name: "Antony Sabu",
      url: "https://github.com/antonysabu1",
    },
  ],
  keywords: [
    "cyber security",
    "threat detection",
    "incident response",
    "digital forensics",
    "SIEM",
    "Python",
    "network security",
  ],
} as const;

export const baseMetadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [...siteConfig.keywords],
  authors: [...siteConfig.authors],
  creator: siteConfig.creator,
  publisher: siteConfig.name,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    title: siteConfig.name,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
    creator: siteConfig.creator,
  },
  // Icons come from the files in app/ (favicon.ico, icon.svg), which Next
  // wires up automatically. The old explicit paths pointed at files that
  // do not exist.
  manifest: "/site.webmanifest",
};

export function createMetadata({
  title,
  description,
  path = "/",
  image,
  noIndex = false,
}: {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  noIndex?: boolean;
}): Metadata {
  const url = `${siteConfig.url}${path}`;
  const ogImage = image ?? siteConfig.ogImage;

  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: title ?? siteConfig.name,
      description: description ?? siteConfig.description,
      url,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title ?? siteConfig.name,
        },
      ],
    },
    twitter: {
      title: title ?? siteConfig.name,
      description: description ?? siteConfig.description,
      images: [ogImage],
    },
    ...(noIndex && {
      robots: {
        index: false,
        follow: false,
      },
    }),
  };
}
