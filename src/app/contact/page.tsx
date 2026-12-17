import type { Metadata } from "next";
import ContactSection from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with IMAM QOLANDANI on GitHub or X — have an idea? Let's build something.",
};

export default function ContactPage() {
  return (
    <div className="pt-[72px]">
      <h1 className="sr-only">Contact IMAM QOLANDANI</h1>
      <ContactSection />
    </div>
  );
}
