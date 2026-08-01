export const site = {
  name: "망원경으로 보이는 세상",
  subtitle: "천문알리기 프로젝트",
  description: "공개 관측과 천문 교육으로 누구나 밤하늘을 가까이 만나는 천문 교육 플랫폼입니다.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://astronomy-outreach.vercel.app",
  contactEmail: "hello@astronomy-outreach.kr",
} as const;
