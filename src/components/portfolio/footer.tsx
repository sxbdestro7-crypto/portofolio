"use client";

import { motion } from "framer-motion";
import { Heart, Github, Linkedin, Twitter, Instagram, ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import type { Profile, SocialLink } from "@/types/portfolio";

interface FooterProps {
  profile: Profile;
  socialLinks: SocialLink[];
}

const iconMap: Record<string, React.ElementType> = {
  github: Github,
  linkedin: Linkedin,
  twitter: Twitter,
  instagram: Instagram,
};

export function Footer({ profile, socialLinks }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-muted/50 border-t">
      {/* Scroll to top button */}
      <motion.div
        className="absolute -top-6 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <Button
          size="icon"
          variant="outline"
          className="rounded-full bg-background shadow-lg"
          onClick={scrollToTop}
        >
          <ArrowUp className="h-4 w-4" />
        </Button>
      </motion.div>

      <div className="container mx-auto px-4 pt-16 pb-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-4">{profile.name}</h3>
            <p className="text-muted-foreground mb-4">
              {profile.tagline}
            </p>
            {/* Social links */}
            <div className="flex gap-2">
              {socialLinks.map((link) => {
                const Icon = iconMap[link.platform.toLowerCase()] || Github;
                return (
                  <motion.a
                    key={link.id}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-full bg-muted hover:bg-primary hover:text-primary-foreground transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Icon className="h-4 w-4" />
                  </motion.a>
                );
              })}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {["about", "skills", "projects", "experience", "contact"].map((section) => (
                <li key={section}>
                  <a
                    href={`#${section}`}
                    className="text-muted-foreground hover:text-foreground transition-colors capitalize"
                  >
                    {section === "about" ? "Tentang" : 
                     section === "skills" ? "Keahlian" :
                     section === "projects" ? "Proyek" :
                     section === "experience" ? "Pengalaman" : "Kontak"}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Kontak</h4>
            <ul className="space-y-2 text-muted-foreground">
              {profile.email && (
                <li>
                  <a href={`mailto:${profile.email}`} className="hover:text-foreground transition-colors">
                    {profile.email}
                  </a>
                </li>
              )}
              {profile.phone && (
                <li>
                  <a href={`tel:${profile.phone}`} className="hover:text-foreground transition-colors">
                    {profile.phone}
                  </a>
                </li>
              )}
              {profile.location && <li>{profile.location}</li>}
            </ul>
          </div>
        </div>

        <Separator className="mb-8" />

        {/* Copyright */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>
            © {currentYear} {profile.name}. All rights reserved.
          </p>
          <p className="flex items-center gap-1">
            Made with <Heart className="h-4 w-4 text-red-500 fill-red-500" /> using Next.js & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
