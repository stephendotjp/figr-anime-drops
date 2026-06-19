import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Countdown } from "@/components/countdown";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { formatPrice, type Figure } from "@/lib/figures";

export function HeroDrop({ figure }: { figure: Figure }) {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden"
    >
      <div className="relative aspect-[3/4] w-full sm:aspect-[4/5]">
        <Image
          src={figure.image}
          alt={`${figure.name} collectible figure`}
          fill
          priority
          unoptimized
          sizes="(max-width: 640px) 100vw, 640px"
          className="object-cover"
        />
        {/* Editorial gradient scrim for legible overlaid type */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />

        <div className="absolute inset-x-0 bottom-0 flex flex-col gap-4 p-5">
          <div className="flex items-center gap-2">
            <StatusBadge status={figure.status} />
            <span className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
              {figure.series} · {figure.edition}
            </span>
          </div>

          <h1
            id="hero-title"
            className="max-w-[14ch] text-4xl font-extrabold leading-[0.95] tracking-tight"
          >
            {figure.name}
          </h1>
          <p className="max-w-[36ch] text-sm text-muted-foreground">
            {figure.tagline}
          </p>

          <Countdown dropAt={figure.dropAt} className="mt-1" />

          <div className="mt-1 flex items-center gap-3">
            <Button asChild size="lg" className="flex-1">
              <Link href={`/figure/${figure.slug}`}>
                Enter the drop
                <ArrowRight size={20} />
              </Link>
            </Button>
            <span className="shrink-0 font-mono text-lg font-bold tabular-nums">
              {formatPrice(figure.price)}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
