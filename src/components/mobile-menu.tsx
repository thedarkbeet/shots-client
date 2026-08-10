"use client";

import Link from "next/link";

import { ThemeToggle } from "@/components/theme-toggle";

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
};

const links = [
  { href: "/", label: "home" },
  { href: "/gallery", label: "gallery" },
  { href: "/about", label: "about me" },
  { href: "/blog", label: "blog" },
] as const;

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-30 flex flex-col bg-background nav:hidden">
      <div className="flex h-[60px] items-center justify-between border-b border-line px-7">
        <Link
          href="/"
          className="text-[13px] font-semibold tracking-[0.02em] text-foreground"
          onClick={onClose}
        >
          shots.thebeet.dev
        </Link>
        <button
          type="button"
          aria-label="Close menu"
          className="inline-flex size-11 items-center justify-center text-foreground"
          onClick={onClose}
        >
          ✕
        </button>
      </div>

      <nav className="flex flex-1 flex-col justify-center gap-7 px-7">
        {links.map(link => (
          <Link
            key={link.href}
            href={link.href}
            className="text-[32px] font-semibold text-foreground/45"
            onClick={onClose}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <div className="flex items-center justify-between border-t border-line px-7 py-6 font-mono text-xs text-muted">
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 items-center"
        >
          Instagram ↗
        </a>
        <a href="mailto:hi@thebeet.dev" className="inline-flex h-11 items-center">
          hi@thebeet.dev
        </a>
        <ThemeToggle />
      </div>
    </div>
  );
}
