import { TopBar } from "@/components/top-bar";
import { HeroDrop } from "@/components/hero-drop";
import { DropCard } from "@/components/drop-card";
import { UpcomingRow } from "@/components/upcoming-row";
import {
  getAllFigures,
  getFeatured,
  getLiveFigures,
  getUpcomingFigures,
} from "@/lib/figures";

function SectionHeader({ title, hint }: { title: string; hint?: string }) {
  return (
    <div className="flex items-baseline justify-between px-5">
      <h2 className="text-lg font-extrabold tracking-tight">{title}</h2>
      {hint && (
        <span className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
          {hint}
        </span>
      )}
    </div>
  );
}

export default function Home() {
  const featured = getFeatured();
  const live = getLiveFigures();
  const upcoming = getUpcomingFigures();
  const all = getAllFigures();

  return (
    <>
      <TopBar />

      <HeroDrop figure={featured} />

      <div className="flex flex-col gap-8 py-8">
        <section className="flex flex-col gap-4">
          <SectionHeader title="Live Now" hint={`${live.length} drops`} />
          <div className="no-scrollbar flex gap-3 overflow-x-auto px-5 pb-1">
            {live.map((figure) => (
              <DropCard key={figure.slug} figure={figure} layout="strip" />
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-4">
          <SectionHeader title="Upcoming" hint="Set a reminder" />
          <div className="flex flex-col gap-2 px-5">
            {upcoming.map((figure) => (
              <UpcomingRow key={figure.slug} figure={figure} />
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-4">
          <SectionHeader title="All Drops" hint={`${all.length} total`} />
          <div className="grid grid-cols-2 gap-3 px-5">
            {all.map((figure) => (
              <DropCard key={figure.slug} figure={figure} />
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
