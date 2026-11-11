"use client";

import { useEffect, useState } from "react";
import { Github, Instagram, Linkedin, Menu } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { navLinks, socialLinks } from "@/lib/data";

const socialIcons = {
  GitHub: Github,
  Instagram: Instagram,
  LinkedIn: Linkedin,
};

// Altura fixa de 4rem (h-16); as seções usam scroll-mt-16 para as âncoras
export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 border-b transition-colors",
        scrolled ? "border-border bg-background" : "border-transparent bg-transparent"
      )}
    >
      <div className="max-w-6xl mx-auto flex h-16 items-center justify-between px-4">
        <a
          href="#inicio"
          className="hidden lg:inline-flex min-h-[2.75rem] items-center text-lg font-bold lowercase tracking-tight"
        >
          Raniery Martins
        </a>

        {/* no celular as redes sociais ocupam o lugar do nome */}
        <ul className="-ml-2 flex items-center lg:hidden">
          {socialLinks.map((link) => {
            const Icon = socialIcons[link.label as keyof typeof socialIcons];
            return (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${link.label} de Raniery Martins (abre em nova aba)`}
                  className="inline-flex h-11 w-11 items-center justify-center"
                >
                  <Icon className="h-7 w-7" aria-hidden="true" />
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <nav aria-label="Principal" className="hidden lg:flex items-center gap-1 mr-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="inline-flex min-h-[2.75rem] items-center px-3 text-sm font-medium lowercase underline-offset-4 hover:underline"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <ThemeToggle />

          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger
              aria-label="Abrir menu"
              className="lg:hidden inline-flex h-11 w-11 items-center justify-center border-2 border-foreground bg-background"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </SheetTrigger>
            <SheetContent side="right" aria-describedby={undefined}>
              <SheetTitle className="lowercase">Menu</SheetTitle>
              <nav aria-label="Principal (celular)" className="mt-6 flex flex-col gap-1">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="px-4 py-3 text-lg font-medium lowercase underline-offset-4 hover:underline"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
