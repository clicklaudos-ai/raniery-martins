import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: ReactNode;
  className?: string;
}

// Entrada curta (200 ms, 12 px) ao entrar na tela. A classe .reveal só esconde o
// conteúdo quando o script inline de app/layout.tsx marca <html class="js">, então
// sem JavaScript tudo continua visível. Estilos em app/globals.css.
export function Reveal({ children, className }: RevealProps) {
  return <div className={cn("reveal", className)}>{children}</div>;
}

// Roda antes da pintura: marca o <html> e revela cada .reveal assim que ele cruza a viewport
export const revealScript = `(function(){var d=document.documentElement;if(!('IntersectionObserver' in window))return;d.classList.add('js');document.addEventListener('DOMContentLoaded',function(){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('is-visible');io.unobserve(e.target);}});});document.querySelectorAll('.reveal').forEach(function(el){io.observe(el);});});})();`;
