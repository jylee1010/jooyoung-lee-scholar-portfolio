import { FileText, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Publication } from "@/lib/academic";
export function PublicationEntry({ publication: p }: { publication: Publication }) {
  return (
    <article className="publication">
      <div className="flex flex-wrap items-center gap-3 mb-2">
        <span className="eyebrow">{p.year}</span>
        {p.status && <span className="text-xs text-muted-foreground">{p.status}</span>}
      </div>
      <h3>{p.title}</h3>
      <p className="mt-2 text-sm">
        {p.authors} ({p.year}).
      </p>
      <p className="text-sm text-muted-foreground italic">{p.venue}</p>
      {(p.pdf || p.doi) && (
        <div className="mt-3 flex gap-2">
          {p.pdf && (
            <Button asChild variant="outline" size="sm">
              <a href={p.pdf} target="_blank" rel="noopener noreferrer">
                <FileText />
                PDF
              </a>
            </Button>
          )}
          {p.doi && (
            <Button asChild variant="ghost" size="sm">
              <a href={p.doi} target="_blank" rel="noopener noreferrer">
                DOI
                <ArrowUpRight />
              </a>
            </Button>
          )}
        </div>
      )}
    </article>
  );
}
