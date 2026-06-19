import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { Countdown } from "@/components/countdown";
import { formatPrice, type Figure } from "@/lib/figures";

export function UpcomingRow({ figure }: { figure: Figure }) {
  return (
    <Link
      href={`/figure/${figure.slug}`}
      className="flex items-center gap-3 rounded-md border border-border bg-card p-2.5 transition-colors hover:border-muted-foreground/40"
    >
      <div className="relative size-16 shrink-0 overflow-hidden rounded-sm bg-background">
        <Image
          src={figure.image}
          alt={`${figure.name} collectible figure`}
          fill
          unoptimized
          sizes="64px"
          className="object-cover"
        />
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
          {figure.series}
        </p>
        <h3 className="truncate text-sm font-bold leading-tight">
          {figure.name}
        </h3>
        <div className="mt-1">
          <Countdown dropAt={figure.dropAt} variant="compact" />
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1.5">
        <span className="font-mono text-sm font-bold tabular-nums">
          {formatPrice(figure.price)}
        </span>
        <ChevronRight size={16} className="text-muted-foreground" />
      </div>
    </Link>
  );
}
