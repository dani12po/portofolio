import type { Metadata } from "next";
import ContactSection from "@/components/sections/ContactSection";

const description =
  "Get in touch with IMAM QOLANDANI on GitHub or X — have an idea? Let's build something.";

export const metadata: Metadata = {
  title: "Contact",
  description,
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    type: "website",
    url: "/contact",
    siteName: "IMAM QOLANDANI",
    title: "Contact · IMAM QOLANDANI",
    description,
    images: [{ url: "/images/og.png", width: 1200, height: 630, alt: "IMAM QOLANDANI — portfolio", type: "image/png" }],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@Iq_dani26",
    site: "@Iq_dani26",
    title: "Contact · IMAM QOLANDANI",
    description,
    images: ["/images/og.png"],
  },
};

export default function ContactPage() {
  return (
    <div className="pt-[72px]">
      <h1 className="sr-only">Contact IMAM QOLANDANI</h1>
      <ContactSection />
    </div>
  );
}
