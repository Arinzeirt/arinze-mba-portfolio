import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://arinzemba.cyou";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Arinze Mba — Technology, Security & Innovation",
    template: "%s | Arinze Mba"
  },
  description:
    "Arinze Mba is a technology entrepreneur and enterprise security architect working across cybersecurity, secure systems and post-quantum readiness.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Arinze Mba — Technology, Security & Innovation",
    description:
      "Explore Arinze Mba’s work in enterprise security, emerging technology, innovation and developing the next generation.",
    siteName: "Arinze Mba"
  },
  twitter: {
    card: "summary_large_image",
    title: "Arinze Mba — Technology, Security & Innovation",
    description:
      "Technology entrepreneur and enterprise security architect working across cybersecurity, secure systems and post-quantum readiness."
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
