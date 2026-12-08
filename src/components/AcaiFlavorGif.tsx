import type { AcaiFlavor } from "../data/acaiFlavors";

export interface AcaiFlavorGifProps {
  flavor: AcaiFlavor;
  className?: string;
  showCaption?: boolean;
}

/**
 * Elemento animado de um sabor.
 *
 * Usa vídeo em loop no lugar de GIF: pesa menos, mantém a qualidade
 * e funciona melhor em celular. WebM é a primeira opção e MP4 é o fallback.
 */
export function AcaiFlavorGif({
  flavor,
  className,
  showCaption = true,
}: AcaiFlavorGifProps) {
  return (
    <figure className={`acai-flavor-card ${className ?? ""}`.trim()}>
      <video
        className="acai-flavor-card__media"
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        poster={flavor.poster}
        aria-label={flavor.alt}
      >
        <source src={flavor.webm} type="video/webm" />
        <source src={flavor.mp4} type="video/mp4" />
      </video>

      {showCaption && (
        <figcaption className="acai-flavor-card__caption">
          <strong>{flavor.name}</strong>
          <span>{flavor.description}</span>
        </figcaption>
      )}
    </figure>
  );
}
