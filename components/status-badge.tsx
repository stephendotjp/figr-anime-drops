import { Badge } from "@/components/ui/badge";
import type { FigureStatus } from "@/lib/figures";
import { cn } from "@/lib/utils";

const labels: Record<FigureStatus, string> = {
  live: "Live",
  upcoming: "Upcoming",
  "sold-out": "Sold Out",
};

export function StatusBadge({
  status,
  className,
}: {
  status: FigureStatus;
  className?: string;
}) {
  if (status === "live") {
    return (
      <Badge className={cn("gap-1.5", className)}>
        <span className="relative flex size-1.5">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary-foreground opacity-75" />
          <span className="relative inline-flex size-1.5 rounded-full bg-primary-foreground" />
        </span>
        {labels.live}
      </Badge>
    );
  }

  if (status === "sold-out") {
    return (
      <Badge variant="muted" className={className}>
        {labels["sold-out"]}
      </Badge>
    );
  }

  return (
    <Badge variant="outline" className={className}>
      {labels.upcoming}
    </Badge>
  );
}
