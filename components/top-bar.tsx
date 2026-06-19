import Link from "next/link";
import { Search, User } from "lucide-react";

export function TopBar() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-screen-sm items-center justify-between px-4">
        <Link
          href="/"
          className="text-xl font-extrabold tracking-tight"
          aria-label="FIGR home"
        >
          FIGR
          <span className="text-primary">.</span>
        </Link>
        <nav className="flex items-center gap-1" aria-label="Utilities">
          <button
            type="button"
            aria-label="Search drops"
            className="flex size-9 items-center justify-center rounded-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            <Search size={20} />
          </button>
          <Link
            href="/account"
            aria-label="Your account"
            className="flex size-9 items-center justify-center rounded-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            <User size={20} />
          </Link>
        </nav>
      </div>
    </header>
  );
}
