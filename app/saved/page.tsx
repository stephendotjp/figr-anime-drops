import Link from "next/link";
import { Bookmark } from "lucide-react";

import { TopBar } from "@/components/top-bar";
import { DropCard } from "@/components/drop-card";
import { Button } from "@/components/ui/button";
import { getBySlug } from "@/lib/figures";

export const metadata = {
  title: "Saved · FIGR",
  description: "Figures you've bookmarked for the next drop.",
};

// A small curated "saved" set to demonstrate the populated state.
const SAVED_SLUGS = ["crimson-vow-sword-maiden", "dragon-knight-valdros"];

export default function SavedPage() {
  const saved = SAVED_SLUGS.map(getBySlug).filter(
    (f): f is NonNullable<typeof f> => Boolean(f)
  );

  return (
    <>
      <TopBar />
      <div className="flex flex-col gap-5 p-5">
        <div className="flex items-center gap-2">
          <Bookmark size={20} className="text-primary" />
          <h1 className="text-2xl font-extrabold tracking-tight">Saved</h1>
        </div>

        {saved.length > 0 ? (
          <div className="grid grid-cols-2 gap-3">
            {saved.map((figure) => (
              <DropCard key={figure.slug} figure={figure} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center gap-4 rounded-md border border-dashed border-border py-16 text-center">
            <Bookmark size={28} className="text-muted-foreground" />
            <p className="text-sm text-muted-foreground">
              Nothing saved yet. Tap the bookmark on a drop to keep it here.
            </p>
            <Button asChild variant="outline" size="sm">
              <Link href="/">Browse drops</Link>
            </Button>
          </div>
        )}
      </div>
    </>
  );
}
