"use client";

import { cn } from "@/lib/utils";
import { useCountdown } from "@/lib/use-countdown";

const pad = (n: number) => n.toString().padStart(2, "0");

function Block({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="flex h-12 min-w-12 items-center justify-center rounded-sm border border-border bg-secondary px-2">
        <span className="font-mono text-xl font-bold tabular-nums tracking-tight">
          {pad(value)}
        </span>
      </div>
      <span className="mt-1.5 text-[10px] font-medium uppercase tracking-widest text-muted-foreground">
        {label}
      </span>
    </div>
  );
}

type CountdownProps = {
  dropAt: string;
  variant?: "full" | "compact";
  className?: string;
};

export function Countdown({
  dropAt,
  variant = "full",
  className,
}: CountdownProps) {
  const { days, hours, minutes, seconds, total } = useCountdown(dropAt);

  if (variant === "compact") {
    return (
      <span
        className={cn(
          "inline-flex items-center gap-1.5 font-mono text-xs font-semibold tabular-nums",
          className
        )}
      >
        <span className="relative flex size-2">
          {total > 0 && (
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-75" />
          )}
          <span className="relative inline-flex size-2 rounded-full bg-primary" />
        </span>
        {total <= 0 ? (
          "Live"
        ) : days > 0 ? (
          <span>
            {days}d {hours}h
          </span>
        ) : hours > 0 ? (
          <span>
            {hours}h {pad(minutes)}m
          </span>
        ) : (
          <span>
            {pad(minutes)}:{pad(seconds)}
          </span>
        )}
      </span>
    );
  }

  if (total <= 0) {
    return (
      <div
        className={cn(
          "inline-flex items-center gap-2 font-mono text-sm font-semibold uppercase tracking-widest text-primary",
          className
        )}
      >
        <span className="relative flex size-2.5">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-75" />
          <span className="relative inline-flex size-2.5 rounded-full bg-primary" />
        </span>
        Available now
      </div>
    );
  }

  return (
    <div className={cn("flex items-end gap-2", className)}>
      <Block value={days} label="Days" />
      <Block value={hours} label="Hrs" />
      <Block value={minutes} label="Min" />
      <Block value={seconds} label="Sec" />
    </div>
  );
}
