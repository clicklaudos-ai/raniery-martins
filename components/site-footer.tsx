import { Github, Instagram, Linkedin } from "lucide-react";
import { socialLinks } from "@/lib/data";

const socialIcons = {
  GitHub: Github,
  Instagram: Instagram,
  LinkedIn: Linkedin,
};

export function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-border py-8">
      <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
        <p className="lowercase">© {new Date().getFullYear()} Raniery Martins</p>
        <ul className="flex items-center gap-2">
          {socialLinks.map((link) => {
            const Icon = socialIcons[link.label as keyof typeof socialIcons];
            return (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${link.label} de Raniery Martins (abre em nova aba)`}
                  className="inline-flex h-11 w-11 items-center justify-center text-foreground hover:bg-foreground hover:text-background transition-colors"
                >
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </a>
              </li>
            );
          })}
        </ul>
        <a
          href="#inicio"
          className="inline-flex min-h-[2.75rem] items-center px-2 lowercase underline-offset-4 hover:underline"
        >
          Voltar ao topo
        </a>
      </div>
    </footer>
  );
}
