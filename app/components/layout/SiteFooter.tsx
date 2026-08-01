import Link from "next/link";
import { navigation } from "@/app/data/navigation";
import { site } from "@/app/data/site";
export function SiteFooter() { return <footer className="bg-[#050a12] text-slate-300"><div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 md:grid-cols-2"><div><p className="text-lg font-bold text-white">{site.name}</p><p className="mt-3 max-w-md leading-7">{site.description}</p></div><nav aria-label="푸터 메뉴" className="grid grid-cols-2 gap-3">{navigation.map((item) => <Link key={item.href} href={item.href} className="hover:text-white">{item.label}</Link>)}</nav></div><div className="border-t border-white/10 px-5 py-5 text-center text-sm">© 2026 {site.name} · {site.contactEmail}</div></footer>; }
