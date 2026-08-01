import type { NavigationItem } from "@/app/types/navigation";

export const navigation: NavigationItem[] = [
  { label: "홈", href: "/" },
  { label: "프로젝트", href: "/project", children: [{ label: "프로젝트 소개", href: "/project/about" }, { label: "목표", href: "/project/goal" }, { label: "연혁", href: "/project/history" }] },
  { label: "활동", href: "/activity" }, { label: "관측", href: "/observation" },
  { label: "천문학 배우기", href: "/learn" }, { label: "갤러리", href: "/gallery" },
  { label: "팀 소개", href: "/people" }, { label: "참여하기", href: "/join" }, { label: "문의", href: "/contact" },
];
