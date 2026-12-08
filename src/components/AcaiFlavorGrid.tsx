import { acaiFlavors } from "../data/acaiFlavors";
import { AcaiFlavorGif } from "./AcaiFlavorGif";

export interface AcaiFlavorGridProps {
  className?: string;
  showCaptions?: boolean;
}

export function AcaiFlavorGrid({
  className,
  showCaptions = true,
}: AcaiFlavorGridProps) {
  return (
    <section
      className={`acai-flavor-grid ${className ?? ""}`.trim()}
      aria-label="Sabores da Açaí Dez"
    >
      {acaiFlavors.map((flavor) => (
        <AcaiFlavorGif
          key={flavor.id}
          flavor={flavor}
          showCaption={showCaptions}
        />
      ))}
    </section>
  );
}
