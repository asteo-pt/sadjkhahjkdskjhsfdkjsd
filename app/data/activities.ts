import type { Activity } from "@/app/types/project";

export const activities: Activity[] = [
  { id: "summer-observation", title: "여름 공개 관측회", date: "2026-08-15", location: "서울 시민천문대", category: "관측", keywords: ["관측", "여름", "망원경"], content: "망원경으로 여름철 별과 성운을 만나는 공개 관측회입니다.", description: "초보자도 안전하게 참여할 수 있도록 관측 안내와 천체 해설을 함께 제공합니다.", image: "/images/gallery/observation01.jpg", status: "모집 중" },
  { id: "telescope-workshop", title: "망원경 처음 만나기", date: "2026-08-22", location: "지역 도서관", category: "교육", keywords: ["교육", "망원경", "입문"], content: "망원경의 원리와 조작법을 배우는 입문 워크숍입니다.", description: "망원경의 구조를 살펴보고 직접 조작하며 관측을 준비합니다.", image: "/images/gallery/telescope01.jpg", status: "공개 예정" },
  { id: "night-sky-lab", title: "별자리 찾기 실험실", date: "2026-09-05", location: "온라인 및 현장", category: "체험", keywords: ["별자리", "체험", "교육"], content: "계절별 별자리와 관측 지도를 활용하는 체험 프로그램입니다.", description: "하늘 지도와 앱을 활용해 스스로 별자리를 찾는 방법을 익힙니다.", image: "/images/gallery/team01.jpg", status: "진행 예정" },
];
