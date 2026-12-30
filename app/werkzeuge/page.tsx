import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/app/components/PageHeader";
import MenuIcon, { SearchIcon } from "@/app/components/home/MenuIcon";
import type { MenuIconName } from "@/lib/nav";

export const metadata: Metadata = {
  title: "الأدوات — القواعد والقاموس ودفتر الأخطاء والنطق",
  description:
    "كل أدوات المراجعة في صفحة واحدة: خريطة القواعد، الكلمات والقواميس، دفتر الأخطاء، والمحادثة والنطق.",
};

const TOOLS: { href: string; label: string; sub: string; icon: MenuIconName }[] = [
  { href: "/grammatik", label: "القواعد", sub: "خريطة القواعد", icon: "map" },
  { href: "/woerterbuch", label: "الكلمات والقواميس", sub: "قاموس + بطاقات", icon: "notebook-tabs" },
  { href: "/fehlerheft", label: "الأخطاء", sub: "دفتر وخريطة", icon: "triangle-alert" },
  { href: "/sprechen", label: "المحادثة", sub: "محاكي + دروس", icon: "messages-square" },
];

export default function WerkzeugePage() {
  return (
    <main>
      <PageHeader
        title="الأدوات"
        crumbs={[{ href: "/", label: "الرئيسية" }, { label: "الأدوات" }]}
      />
      <div className="mx-auto w-full max-w-5xl px-4 pb-10 pt-4">
        {/* Search left the home screen and lives here with the rest of the tools. */}
        <form action="/suche" role="search" className="app-search mb-4">
          <SearchIcon className="app-search-icon" />
          <input type="search" name="q" placeholder="ابحث عن درس أو كلمة أو قاعدة" aria-label="ابحث عن درس أو كلمة أو قاعدة" />
        </form>
        <ul className="grid gap-3 sm:grid-cols-2">
          {TOOLS.map((tool) => (
            <li key={tool.href}>
              <Link
                href={tool.href}
                className="flex h-full items-center gap-3 rounded-2xl border border-black/10 bg-white p-4 transition hover:border-black/25"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-black/5">
                  <MenuIcon name={tool.icon} className="h-5 w-5" />
                </span>
                <span className="min-w-0">
                  <span className="block font-semibold">{tool.label}</span>
                  <span className="block text-sm opacity-70">{tool.sub}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
