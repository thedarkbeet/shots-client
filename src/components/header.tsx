"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { MobileMenu } from "@/components/mobile-menu";
import { ThemeToggle } from "@/components/theme-toggle";

const navLinks = [
  { href: "/gallery", label: "gallery" },
  { href: "/about", label: "about me" },
  { href: "/blog", label: "blog" },
] as const;

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-20 h-[60px] border-b border-line bg-chrome backdrop-blur-[14px]">
        <div className="flex h-full items-center justify-between px-7">
          <Link
            href="/"
            className=" flex text-[13px] font-semibold tracking-[0.02em] text-foreground hover:text-[20px] transition-all"
          >
            shots.thebeet.dev
          </Link>

          <nav className="hidden items-center gap-6 nav:flex">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-[13px] tracking-[0.03em] hover:text-emerald-950 hover:font-bold transition-all ${
                    active ? "text-foreground" : "text-foreground/55"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-4 nav:flex">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[13px] tracking-[0.03em] text-foreground/55"
            >
              Instagram ↗
            </a>
            <ThemeToggle />
          </div>

          <button
            type="button"
            aria-label="Open menu"
            className="inline-flex size-11 items-center justify-center nav:hidden"
            onClick={() => setMenuOpen(true)}
          >
            <span className="flex w-5 flex-col gap-1.5">
              <span className="h-[1.5px] w-full bg-foreground" />
              <span className="h-[1.5px] w-full bg-foreground" />
            </span>
          </button>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
