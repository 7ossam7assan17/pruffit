import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import Link from "next/link";
import { heroSlideAt } from "@/lib/hero-rotation";

import ErrorsLine from "@/app/components/home/ErrorsLine";
import MenuIcon, { ChevronLeft, SearchIcon } from "@/app/components/home/MenuIcon";
import PlanCard from "@/app/components/home/PlanCard";
import ContinueCard from "@/app/components/ContinueCard";
import { NAV_GROUPS, type NavLink } from "@/lib/nav";
import { KNOTEN } from "@/lib/grammatik";
import { PLAN_WORDS } from "@/lib/plan-index";
import HomeAccountLinks from "@/app/components/HomeAccountLinks";

export const metadata: Metadata = {
  title: "PrüFit — خطتك اليوم",
  description:
    `منصة التدريب على امتحان جوته B1 و B2: خطة يومية، دروس، قراءة واستماع، تصحيح كتابة بالعربية، وقاموس ${PLAN_WORDS.length} كلمة.`,
};

// Two rows carry a number instead of a phrase, and both are counted from the
// bank itself, so the menu can never promise more than the platform holds.
const COUNTS: Record<string, string> = {
  "/grammatik": `${KNOTEN.length} موضوع`,
  "/woerterbuch": `${PLAN_WORDS.length} كلمة`,
};

function Zeile({ link }: { link: NavLink }) {
  return (
    <Link href={link.href} className="app-row">
      <span className="app-row-icon">
        <MenuIcon name={link.icon} />
      </span>
      <span className="app-row-text">
        <span className="app-row-label">{link.label}</span>
        {link.href === "/fehlerheft" ? <ErrorsLine fallback={link.sub} /> : <span className="app-row-sub">{COUNTS[link.href] ?? link.sub}</span>}
      </span>
      <span className="app-row-chevron">
        <ChevronLeft />
      </span>
    </Link>
  );
}

// The banner picture is picked from the clock. Caching it for five minutes lets
// the page stay static and still swap to the next picture within one slot.
async function currentHero() {
  "use cache";
  cacheLife({ stale: 0, revalidate: 300, expire: 3600 });
  return heroSlideAt(Date.now());
}

export default async function HomePage() {
  const hero = await currentHero();
  return (
    <main dir="rtl" className="app-home">
      <div className="app-shell">
        <header className="app-brand">
          <div className="app-brand-wrap">
            <span className="app-brand-name" dir="ltr">
              Prü<span>Fit</span>
            </span>
            <span className="app-brand-rule" aria-hidden="true" />
          </div>
          <Link href="/konto" className="app-round" aria-label="حسابي">
            <MenuIcon name="user" className="h-[18px] w-[18px]" />
          </Link>
        </header>

        <form action="/suche" role="search" className="app-search">
          <SearchIcon className="app-search-icon" />
          <input type="search" name="q" placeholder="ابحث عن درس أو كلمة أو قاعدة" aria-label="ابحث عن درس أو كلمة أو قاعدة" />
        </form>

        <figure className="app-hero">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={hero.src} alt={hero.alt} width={1200} height={700} loading="eager" />
          <figcaption>{hero.caption}</figcaption>
        </figure>

        <Link
          href="/stunde"
          className="mb-3 flex items-center justify-between rounded-2xl bg-[var(--ink)] px-4 py-3 text-white"
        >
          <span className="text-sm font-bold">حصة النهاردة مع فراو ليل</span>
          <span className="text-xs opacity-80">شرح ← سؤال ← تصحيح</span>
        </Link>

        <ContinueCard className="mb-3" />
        <PlanCard />

        {NAV_GROUPS.map((group) => (
          <section key={group.key} className="app-section">
            <h2 className="app-section-title">{group.label}</h2>
            <div className="app-card">
              {group.links.map((link) => (
                <Zeile key={link.href} link={link} />
              ))}
            </div>
          </section>
        ))}

        <HomeAccountLinks />
      </div>

    </main>
  );
}
