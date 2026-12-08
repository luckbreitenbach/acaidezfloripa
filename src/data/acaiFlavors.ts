export type AcaiFlavorId =
  | "morango-banana-leite-em-po"
  | "cupuacu-abacaxi"
  | "smoothie-morango"
  | "smoothie-manga-coco"
  | "leite-em-po-creme-de-avela";

export interface AcaiFlavor {
  id: AcaiFlavorId;
  name: string;
  description: string;
  webm: string;
  mp4: string;
  poster: string;
  alt: string;
}

const asset = (fileName: string) => `/assets/acai-dez/${fileName}`;

export const acaiFlavors = [
  {
    id: "morango-banana-leite-em-po",
    name: "Morango, banana & leite em pó",
    description: "Açaí em camadas com morango, banana e leite em pó.",
    webm: asset("morango-banana-leite-em-po.webm"),
    mp4: asset("morango-banana-leite-em-po.mp4"),
    poster: asset("morango-banana-leite-em-po-poster.jpg"),
    alt: "Copo de açaí com morango, banana e leite em pó em cenário praiano",
  },
  {
    id: "cupuacu-abacaxi",
    name: "Cupuaçu & abacaxi",
    description: "Cupuaçu cremoso com abacaxi.",
    webm: asset("cupuacu-abacaxi.webm"),
    mp4: asset("cupuacu-abacaxi.mp4"),
    poster: asset("cupuacu-abacaxi-poster.jpg"),
    alt: "Copo de cupuaçu com abacaxi em cenário praiano",
  },
  {
    id: "smoothie-morango",
    name: "Smoothie de morango",
    description: "Smoothie gelado de morango.",
    webm: asset("smoothie-morango.webm"),
    mp4: asset("smoothie-morango.mp4"),
    poster: asset("smoothie-morango-poster.jpg"),
    alt: "Copo de smoothie de morango em cenário praiano",
  },
  {
    id: "smoothie-manga-coco",
    name: "Smoothie de manga & coco",
    description: "Smoothie de manga com coco.",
    webm: asset("smoothie-manga-coco.webm"),
    mp4: asset("smoothie-manga-coco.mp4"),
    poster: asset("smoothie-manga-coco-poster.jpg"),
    alt: "Copo de smoothie de manga e coco em cenário praiano",
  },
  {
    id: "leite-em-po-creme-de-avela",
    name: "Leite em pó & creme de avelã",
    description: "Açaí em camadas com leite em pó e creme de avelã.",
    webm: asset("leite-em-po-creme-de-avela.webm"),
    mp4: asset("leite-em-po-creme-de-avela.mp4"),
    poster: asset("leite-em-po-creme-de-avela-poster.jpg"),
    alt: "Copo de açaí com leite em pó e creme de avelã em cenário praiano",
  },
] as const satisfies readonly AcaiFlavor[];

export const acaiFlavorById: Record<AcaiFlavorId, AcaiFlavor> =
  Object.fromEntries(acaiFlavors.map((flavor) => [flavor.id, flavor])) as Record<
    AcaiFlavorId,
    AcaiFlavor
  >;
