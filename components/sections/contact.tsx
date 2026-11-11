import { Github, Instagram, Linkedin, MessageCircle } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { socialLinks, whatsappUrl } from "@/lib/data";

const socialIcons = {
  GitHub: Github,
  Instagram: Instagram,
  LinkedIn: Linkedin,
};

export function Contact() {
  return (
    <section id="contato" className="relative z-10 scroll-mt-16 py-12 md:py-16">
      <Reveal className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">Vamos Trabalhar Juntos</h2>
        <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
          Estou sempre interessado em ouvir sobre novos projetos e oportunidades.
          Vamos criar algo incrível juntos.
        </p>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 bg-primary text-primary-foreground px-8 py-4 rounded-full text-lg font-medium hover:bg-primary/90 transition-colors"
        >
          <MessageCircle className="w-6 h-6" />
          Entre em Contato
        </a>

        <ul className="mt-12 flex flex-wrap justify-center gap-4">
          {socialLinks.map((link) => {
            const Icon = socialIcons[link.label as keyof typeof socialIcons];
            return (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-primary/10 hover:bg-primary/20 font-medium transition-colors"
                >
                  <Icon className="w-5 h-5" />
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>
      </Reveal>
    </section>
  );
}
