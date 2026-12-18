import { Facebook, Github, Instagram, Linkedin, Twitter, type LucideIcon } from "lucide-react";
import type { SocialKey } from "@/data/site";

const icons: Record<SocialKey, LucideIcon> = {
  github: Github,
  x: Twitter,
  linkedin: Linkedin,
  instagram: Instagram,
  facebook: Facebook,
};

export default function SocialIcon({
  name,
  className,
}: {
  name: SocialKey;
  className?: string;
}) {
  const Icon = icons[name];
  return <Icon className={className} aria-hidden="true" />;
}
