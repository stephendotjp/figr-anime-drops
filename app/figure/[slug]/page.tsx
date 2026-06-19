import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import type { Metadata } from "next";

import { FigureDetail } from "@/components/figure-detail";
import { figures, getBySlug } from "@/lib/figures";

export function generateStaticParams() {
  return figures.map((figure) => ({ slug: figure.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const figure = getBySlug(slug);
  if (!figure) return { title: "Drop not found · FIGR" };
  return {
    title: `${figure.name} · FIGR`,
    description: figure.tagline,
  };
}

export default async function FigurePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const figure = getBySlug(slug);

  if (!figure) notFound();

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-screen-sm items-center gap-2 px-4">
          <Link
            href="/"
            aria-label="Back to drops"
            className="flex size-9 items-center justify-center rounded-sm text-foreground transition-colors hover:bg-secondary"
          >
            <ChevronLeft size={22} />
          </Link>
          <span className="truncate text-sm font-bold">{figure.series}</span>
        </div>
      </header>

      <FigureDetail figure={figure} />
    </>
  );
}
