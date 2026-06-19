import { TopBar } from "@/components/top-bar";
import { UpcomingRow } from "@/components/upcoming-row";
import { getUpcomingFigures } from "@/lib/figures";

export const metadata = {
  title: "Upcoming · FIGR",
  description: "Drops landing soon. Set a reminder so you never miss one.",
};

export default function UpcomingPage() {
  const upcoming = getUpcomingFigures();

  return (
    <>
      <TopBar />
      <div className="flex flex-col gap-5 p-5">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight">Upcoming</h1>
          <p className="text-sm text-muted-foreground">
            {upcoming.length} drops landing soon — set a reminder.
          </p>
        </div>
        <div className="flex flex-col gap-2">
          {upcoming.map((figure) => (
            <UpcomingRow key={figure.slug} figure={figure} />
          ))}
        </div>
      </div>
    </>
  );
}
