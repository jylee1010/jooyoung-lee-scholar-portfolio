import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { filterPublications, publications } from "@/lib/academic";
import { PublicationEntry } from "@/components/publication-entry";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
export const Route = createFileRoute("/publications")({
  head: () => ({
    meta: [
      { title: "Publications | Jooyoung Lee" },
      {
        name: "description",
        content:
          "Publications, working papers and talks by Jooyoung Lee in semantics, pragmatics and computational linguistics.",
      },
      { property: "og:title", content: "Publications | Jooyoung Lee" },
      {
        property: "og:description",
        content: "Browse research papers and talks by type and year, with downloadable PDFs.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Publications,
});
function Publications() {
  const [type, setType] = useState("All types");
  const [year, setYear] = useState("All years");
  const types = ["All types", "Conference Proceedings", "Working Papers", "Talks"];
  const years = ["All years", ...Array.from(new Set(publications.map((p) => String(p.year))))];
  const filtered = filterPublications(type, year);
  return (
    <main className="site-width fade-in pb-16">
      <div className="pt-14 pb-10">
        <p className="eyebrow mb-4">Papers & presentations</p>
        <h1 className="hero-name">Publications</h1>
        <p className="text-muted-foreground mt-5">
          Formal perspectives on meaning. Computational approaches to language.
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-3 border-y border-border py-5">
        <SlidersHorizontal className="size-4 text-muted-foreground mr-2" />
        <Select value={type} onValueChange={setType}>
          <SelectTrigger className="w-[225px]" aria-label="Publication type">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {types.map((t) => (
              <SelectItem key={t} value={t}>
                {t}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={year} onValueChange={setYear}>
          <SelectTrigger className="w-[130px]" aria-label="Publication year">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {years.map((y) => (
              <SelectItem key={y} value={y}>
                {y}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <span className="text-xs text-muted-foreground ml-auto" aria-live="polite">
          {filtered.length} results
        </span>
      </div>
      {types.slice(1).map((t) => {
        const group = filtered.filter((p) => p.type === t);
        return group.length > 0 ? (
          <section key={t} className="pt-10">
            <h2 className="section-title">{t}</h2>
            {group.map((p) => (
              <PublicationEntry key={`${p.title}-${p.year}`} publication={p} />
            ))}
          </section>
        ) : null;
      })}
      {filtered.length === 0 && (
        <p role="status" className="py-16 text-center text-muted-foreground">
          No publications match these filters.
        </p>
      )}
    </main>
  );
}
