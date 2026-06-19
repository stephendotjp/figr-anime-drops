import Image from "next/image";
import Link from "next/link";

import { Countdown } from "@/components/countdown";
import { StatusBadge } from "@/components/status-badge";
import { formatPrice, type Figure } from "@/lib/figures";
import { cn } from "@/lib/utils";

type DropCardProps = {
  figure: Figure;
  /** "grid" for the 2-col grid, "strip" for the horizontal Live Now rail. */
  layout?: "grid" | "strip";
};

export function DropCard({ figure, layout = "grid" }: DropCardProps) {
  return (
    <Link
      href={`/figure/${figure.slug}`}
      className={cn(
        "group flex flex-col overflow-hidden rounded-md border border-border bg-card transition-colors hover:border-muted-foreground/40",
        layout === "strip" && "w-44 shrink-0"
      )}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-background">
        <Image
          src={figure.image}
          alt={`${figure.name} collectible figure`}
          fill
          unoptimized
          sizes="(max-width: 640px) 50vw, 220px"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute left-2 top-2">
          <StatusBadge status={figure.status} />
        </div>
        {figure.status === "upcoming" && (
          <div className="absolute bottom-2 left-2 rounded-sm bg-background/80 px-1.5 py-1 backdrop-blur-sm">
            <Countdown dropAt={figure.dropAt} variant="compact" />
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-1 p-3">
        <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
          {figure.series}
        </p>
        <h3 className="line-clamp-2 text-sm font-bold leading-tight">
          {figure.name}
        </h3>
        <div className="mt-auto flex items-center justify-between gap-2 pt-2">
          <span className="truncate text-[10px] uppercase tracking-wide text-muted-foreground">
            {figure.edition}
          </span>
          <span className="shrink-0 font-mono text-sm font-bold tabular-nums">
            {formatPrice(figure.price)}
          </span>
        </div>
      </div>
    </Link>
  );
}
