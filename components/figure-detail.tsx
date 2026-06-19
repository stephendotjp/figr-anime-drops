"use client";

import { useState } from "react";
import Image from "next/image";
import { Bell, BellRing, Check, ShoppingBag, Ruler, Move3d, Layers, Hash } from "lucide-react";

import { Countdown } from "@/components/countdown";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { formatPrice, type Figure } from "@/lib/figures";

function Spec({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Ruler;
  label: string;
  value: string;
}) {
  return (
    <Card>
      <CardContent className="flex flex-col gap-1.5 p-3">
        <Icon size={16} className="text-primary" />
        <span className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
          {label}
        </span>
        <span className="text-sm font-bold">{value}</span>
      </CardContent>
    </Card>
  );
}

function ActionBar({ figure }: { figure: Figure }) {
  const [reminded, setReminded] = useState(false);

  if (figure.status === "live") {
    return (
      <Button size="lg" className="flex-1">
        <ShoppingBag size={20} />
        Buy now
      </Button>
    );
  }

  if (figure.status === "sold-out") {
    return (
      <Button size="lg" variant="secondary" disabled className="flex-1">
        Sold out
      </Button>
    );
  }

  return (
    <Button
      size="lg"
      variant={reminded ? "outline" : "default"}
      className="flex-1"
      aria-pressed={reminded}
      onClick={() => setReminded((v) => !v)}
    >
      {reminded ? (
        <>
          <BellRing size={20} />
          Reminder set
        </>
      ) : (
        <>
          <Bell size={20} />
          Notify me
        </>
      )}
    </Button>
  );
}

export function FigureDetail({ figure }: { figure: Figure }) {
  return (
    <div className="pb-28">
      <div className="relative aspect-square w-full bg-card">
        <Image
          src={figure.image}
          alt={`${figure.name} collectible figure`}
          fill
          priority
          unoptimized
          sizes="(max-width: 640px) 100vw, 640px"
          className="object-cover"
        />
        <div className="absolute left-4 top-4">
          <StatusBadge status={figure.status} />
        </div>
      </div>

      <div className="flex flex-col gap-6 p-5">
        <div className="flex flex-col gap-2">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">
            {figure.series}
          </p>
          <h1 className="text-3xl font-extrabold leading-tight tracking-tight">
            {figure.name}
          </h1>
          <p className="text-sm text-muted-foreground">{figure.tagline}</p>
        </div>

        <Card>
          <CardContent className="flex items-center justify-between gap-4 p-4">
            <div className="flex flex-col gap-1">
              <span className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                {figure.status === "live"
                  ? "Drop is live"
                  : figure.status === "sold-out"
                    ? "This drop has ended"
                    : "Drops in"}
              </span>
              <Countdown dropAt={figure.dropAt} variant="full" />
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-2 gap-3">
          <Spec icon={Move3d} label="Scale" value={figure.scale} />
          <Spec icon={Ruler} label="Height" value={figure.height} />
          <Spec icon={Layers} label="Material" value={figure.material} />
          <Spec icon={Hash} label="Edition" value={figure.edition} />
        </div>

        <div className="flex items-start gap-2 rounded-md border border-border bg-card p-4 text-xs text-muted-foreground">
          <Check size={16} className="mt-0.5 shrink-0 text-primary" />
          <p>
            Authenticity guaranteed. Each figure ships numbered within its
            limited run with a holographic certificate.
          </p>
        </div>
      </div>

      {/* Sticky bottom action bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-background/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-screen-sm items-center gap-4 px-5 py-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]">
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-widest text-muted-foreground">
              Price
            </span>
            <span className="font-mono text-xl font-bold tabular-nums">
              {formatPrice(figure.price)}
            </span>
          </div>
          <ActionBar figure={figure} />
        </div>
      </div>
    </div>
  );
}
