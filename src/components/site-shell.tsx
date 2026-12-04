import { Link, useLocation } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { documents } from "@/lib/academic";
import { withBase } from "@/lib/utils";
const sections = ["About", "Research", "Teaching", "Contact"];
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const sectionLinks = sections.map((label) => (
    <Button key={label} asChild variant="ghost" size="sm">
      <a className="nav-link" href={withBase(`/#${label.toLowerCase()}`)} onClick={() => setOpen(false)}>
        {label}
      </a>
    </Button>
  ));
  return (
    <header className="site-header">
      <div className="site-width flex h-20 items-center justify-between">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          Jooyoung Lee<span className="text-primary">.</span>
        </Link>
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-1">
          {sectionLinks.slice(0, 2)}
          <Button asChild variant="ghost" size="sm">
            <Link
              to="/publications"
              className="nav-link"
              data-active={pathname === "/publications"}
            >
              Publications
            </Link>
          </Button>
          {sectionLinks.slice(2, 3)}
          <Button asChild variant="ghost" size="sm">
            <a href={documents.cv} target="_blank" rel="noopener noreferrer" className="nav-link">
              CV
              <ArrowUpRight />
            </a>
          </Button>
          {sectionLinks.slice(3)}
        </nav>
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </Button>
      </div>
      {open && (
        <nav
          aria-label="Mobile navigation"
          className="site-width flex flex-col items-start pb-5 md:hidden"
        >
          {sectionLinks}
          <Button asChild variant="ghost">
            <Link to="/publications" onClick={() => setOpen(false)}>
              Publications
            </Link>
          </Button>
          <Button asChild variant="ghost">
            <a href={documents.cv} target="_blank" rel="noopener noreferrer">
              CV
              <ArrowUpRight />
            </a>
          </Button>
        </nav>
      )}
    </header>
  );
}
export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="site-width flex flex-wrap items-center justify-between gap-3">
        <span>© 2026 Jooyoung Lee</span>
        <span>Linguistics · Providence, Rhode Island</span>
        <a href={withBase("/#")} className="text-primary">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
