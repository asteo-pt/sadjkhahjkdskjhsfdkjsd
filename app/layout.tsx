import type { Metadata, Viewport } from "next";
import "./globals.css";
import { site } from "@/app/data/site";
export const metadata: Metadata = { metadataBase: new URL(site.url), title: { default: site.name, template: `%s | ${site.name}` }, description: site.description, keywords: ["천문 교육", "공개 관측", "망원경", "천문알리기"], icons: { icon: "/favicon.svg" }, openGraph: { type: "website", locale: "ko_KR", title: site.name, description: site.description, images: [{ url: "/og.png", width: 1730, height: 909, alt: "망원경으로 보이는 세상" }] }, twitter: { card: "summary_large_image", title: site.name, description: site.description, images: ["/og.png"] } };
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#07101D" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { const structuredData = { "@context": "https://schema.org", "@type": "EducationalOrganization", name: site.name, description: site.description, url: site.url }; return <html lang="ko"><body>{children}<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} /></body></html>; }
