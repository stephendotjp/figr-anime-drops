import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-5 p-8 text-center">
      <p className="font-mono text-5xl font-extrabold text-primary">404</p>
      <h1 className="text-xl font-extrabold tracking-tight">Drop not found</h1>
      <p className="max-w-[32ch] text-sm text-muted-foreground">
        This figure has either sold out of the catalog or never existed.
      </p>
      <Button asChild>
        <Link href="/">Back to drops</Link>
      </Button>
    </div>
  );
}
