import { cn } from "@/lib/utils";

export interface ResponsiveImageSource {
  // caminho base em public/images/opt, sem o sufixo de largura (ver scripts/optimize-images.js)
  src: string;
  width: number;
  height: number;
  alt: string;
}

interface ResponsiveImageProps {
  image: ResponsiveImageSource;
  sizes: string;
  className?: string;
}

// Imagem abaixo da dobra: WebP pré-gerado em 480 e 960 px, com lazy loading
export function ResponsiveImage({ image, sizes, className }: ResponsiveImageProps) {
  return (
    <img
      src={`${image.src}-960.webp`}
      srcSet={`${image.src}-480.webp 480w, ${image.src}-960.webp 960w`}
      sizes={sizes}
      width={image.width}
      height={image.height}
      alt={image.alt}
      loading="lazy"
      decoding="async"
      className={cn("h-auto w-full", className)}
    />
  );
}
