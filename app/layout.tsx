import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://arinzemba.cyou";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Arinze Mba | Technology, Security & Innovation",
    template: "%s | Arinze Mba"
  },
  description:
    "The official website of Arinze Mba — enterprise security architect, technology entrepreneur, and advocate for secure digital transformation.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Arinze Mba | Technology, Security & Innovation",
    description:
      "Professional profile, projects, research, speaking and initiatives of Arinze Mba.",
    siteName: "Arinze Mba"
  },
  twitter: {
    card: "summary_large_image",
    title: "Arinze Mba | Technology, Security & Innovation",
    description:
      "Professional profile, projects, research, speaking and initiatives of Arinze Mba."
  },
  robots: { index: true, follow: true }
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Arinze Mba",
  url: siteUrl,
  jobTitle: "Enterprise Security Architect",
  description:
    "Technology entrepreneur working across enterprise security, cryptographic resilience and secure digital transformation.",
  worksFor: {
    "@type": "Organization",
    name: "Enet Technologies"
  }
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        {children}
      </body>
    </html>
  );
}