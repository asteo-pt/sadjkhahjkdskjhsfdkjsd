import type { GalleryItem } from "@/app/types/gallery";

export const gallery: GalleryItem[] = [
  { id: "star-trail", title: "별의 궤적", category: "별", keywords: ["별", "장노출"], content: "관측지 위로 흐르는 별의 궤적", image: "/images/hero/main-night.jpg", alt: "천문대 위 밤하늘의 별 궤적", date: "2026-08-01", object: "별 궤적", telescope: "삼각대", camera: "디지털 카메라", exposure: "30초 다중 노출" },
  { id: "observatory", title: "관측의 밤", category: "관측", keywords: ["망원경", "관측"], content: "망원경과 함께하는 관측 현장", image: "/images/gallery/telescope01.jpg", alt: "별이 보이는 밤하늘과 관측 장비", date: "2026-07-20", object: "관측 현장", telescope: "굴절망원경", camera: "디지털 카메라", exposure: "20초" },
];
