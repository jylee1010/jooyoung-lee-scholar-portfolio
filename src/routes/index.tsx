import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Download, Mail, MapPin, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PublicationEntry } from "@/components/publication-entry";
import { documents, publications, courses, email, profiles } from "@/lib/academic";
import portrait from "@/assets/jooyoung-lee-headshot.jpg.asset.json";
import taxonomy from "@/assets/adverb-taxonomy-detail.png.asset.json";
import { withBase } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Jooyoung Lee | Semantics, Pragmatics & Computational Linguistics" },
      {
        name: "description",
        content:
          "Jooyoung Lee is a linguistics researcher at Brown University studying meaning, ambiguity, and language through formal and computational approaches.",
      },
      { property: "og:title", content: "Jooyoung Lee | Linguistics Researcher" },
      {
        property: "og:description",
        content:
          "Research, publications and teaching in semantics, pragmatics and computational linguistics.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});
function SectionHeading({ number, title }: { number: string; title: string }) {
  return (
    <h2 className="section-title mb-7">
      <span className="section-number">{number}</span>
      {title}
    </h2>
  );
}
function Index() {
  return (
    <main className="site-width fade-in">
      <section className="pt-14 pb-14 md:pt-20 md:pb-16" aria-labelledby="name">
        <div className="flex items-center justify-between gap-5 md:gap-12">
          <div>
            <p className="eyebrow mb-4">Semantics · Pragmatics · Computational Linguistics</p>
            <h1 id="name" className="hero-name">
              Jooyoung Lee
            </h1>
            <p className="mt-5 text-lg">Linguistics Researcher · Ph.D.</p>
            <p className="text-muted-foreground">Brown University</p>
          </div>
          <img src={withBase(portrait.url)} alt="Jooyoung Lee" className="academic-portrait shrink-0" />
        </div>
        <p className="hero-tagline mt-8">
          I study how meaning takes shape—
          <br className="hidden sm:block" /> in language, in context, and in computation.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Button asChild>
            <a href={`mailto:${email}`}>
              <Mail />
              Get in touch
            </a>
          </Button>
          <Button asChild variant="outline">
            <a href={documents.cv} target="_blank" rel="noopener noreferrer">
              <Download />
              Curriculum vitae
            </a>
          </Button>
        </div>
        <div className="mt-4 flex flex-wrap gap-5">
          {profiles.map((p) => (
            <Button key={p.label} asChild variant="link" size="sm" className="px-0">
              <a href={p.url} target="_blank" rel="noopener noreferrer">
                {p.label}
                <ArrowUpRight />
              </a>
            </Button>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <MapPin className="size-3.5" />
            Providence, Rhode Island
          </span>
          <span>Research collaborator · Luxembourg Institute of Science and Technology</span>
        </div>
      </section>
      <section id="about" className="section">
        <SectionHeading number="01" title="About me" />
        <div className="reading-width space-y-4">
          <p>
            I earned my Ph.D. in Linguistics at{" "}
            <a
              className="text-link"
              href="https://www.brown.edu/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Brown University
            </a>{" "}
            and work at the intersection of formal semantics, pragmatics, and computational
            linguistics. My research asks how expressions acquire different meanings in context, and
            how we can capture that interpretive flexibility in both linguistic theory and
            computational models.
          </p>
          <p>
            My dissertation,{" "}
            <em>
              Resolving Adverbial Ambiguity: Formal and Corpus-Based Approaches to Interpretive
              Flexibility
            </em>
            , brings together formal analysis and corpus-based methods to investigate adverbial
            meaning. I also collaborate with researchers at the Luxembourg Institute of Science and
            Technology on lexical semantics and natural language processing.
          </p>
          <p>
            I work on English and Korean, with fieldwork experience in A’ingae. Before coming to
            Brown, I completed my M.A. in Linguistics and B.A. in English Language and Literature at
            Ewha Womans University.
          </p>
        </div>
        <div className="mt-7 flex flex-wrap gap-2">
          {[
            "Formal semantics",
            "Pragmatics",
            "Lexical semantics",
            "Computational linguistics",
            "Natural language processing",
          ].map((t) => (
            <span key={t} className="interest-tag">
              {t}
            </span>
          ))}
        </div>
      </section>
      <section id="research" className="section">
        <SectionHeading number="02" title="Research" />
        <div className="research-grid">
          <article className="research-item">
            <span className="eyebrow">Lexical semantics & NLP</span>
            <h3>Giving adverbs their due</h3>
            <p>
              A linguistically grounded supersense taxonomy extending WordNet’s coverage of adverbs.
              This work bridges formal distinctions in adverb meaning with corpus annotation and
              computational lexical resources.
            </p>
            <img
              src={withBase(taxonomy.url)}
              alt="Adverb supersense taxonomy, showing manner, degree, temporal and other semantic categories"
              className="taxonomy-image mt-5"
            />
            <p className="mt-4 text-xs">With Jader Martins Camboim de Sá & Cédric Pruski · LIST</p>
            <Button asChild variant="link" className="mt-3 self-start px-0">
              <a href={documents.lrec} target="_blank" rel="noopener noreferrer">
                Read the paper
                <ArrowUpRight />
              </a>
            </Button>
          </article>
          <article className="research-item">
            <span className="eyebrow">Semantics & pragmatics</span>
            <h3>
              Quotation, demonstration,
              <br />
              and <em>like</em>
            </h3>
            <div className="research-example">
              She danced like,
              <br />
              <em>“this is my last dance.”</em>
            </div>
            <p className="mt-5">
              How does <em>like</em> introduce both reported content and depictions of manner? A
              two-tiered analysis explains these readings through iconic characterization and
              pragmatic competition with bare quotation.
            </p>
            <p className="mt-5 text-xs">With feedback from Scott AnderBois · Brown University</p>
            <Button asChild variant="link" className="mt-auto pt-5 self-start px-0">
              <a href={documents.sub} target="_blank" rel="noopener noreferrer">
                Read the paper
                <ArrowUpRight />
              </a>
            </Button>
          </article>
          <article className="research-item">
            <span className="eyebrow">Representation learning</span>
            <h3>Word meaning in context</h3>
            <p>
              LANE uses lexical adversarial negative examples to train language models to focus on a
              target word rather than sentence-level shortcuts. We investigate fine-grained word
              sense disambiguation and lexical semantic change.
            </p>
            <p className="mt-4 text-xs">
              With Jader Martins Camboim de Sá, Cédric Pruski & Marcos Da Silveira
            </p>
            <Button asChild variant="link" className="mt-3 self-start px-0">
              <a href={documents.lane} target="_blank" rel="noopener noreferrer">
                Read the manuscript
                <ArrowUpRight />
              </a>
            </Button>
          </article>
          <article className="research-item">
            <span className="eyebrow">Dissertation</span>
            <h3>Resolving adverbial ambiguity</h3>
            <p>
              Formal and corpus-based approaches to interpretive flexibility: connecting event
              structure, adverbial modification, and context-sensitive meaning.
            </p>
            <p className="mt-4 text-xs">Advisor: Scott AnderBois · Brown University</p>
            <Button asChild variant="link" className="mt-auto pt-5 self-start px-0">
              <a href={documents.dissertation} target="_blank" rel="noopener noreferrer">
                Read the dissertation
                <ArrowUpRight />
              </a>
            </Button>
          </article>
        </div>
      </section>
      <section id="publications" className="section">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <SectionHeading number="03" title="Selected publications" />
          <Button asChild variant="link" className="mb-7 px-0">
            <Link to="/publications">
              All publications
              <ArrowRight />
            </Link>
          </Button>
        </div>
        {publications.slice(0, 3).map((p) => (
          <PublicationEntry key={p.title} publication={p} />
        ))}
      </section>
      <section id="teaching" className="section">
        <SectionHeading number="04" title="Teaching" />
        <p className="reading-width text-muted-foreground mb-7">
          Teaching assistant at Brown University. I completed the Sheridan Teaching Program
          (Certificate I) in 2025 and delivered a guest lecture on the methodology of semantic
          fieldwork.
        </p>
        <div>
          {courses.map(([term, title, code]) => (
            <div
              key={`${term}-${code}`}
              className="grid grid-cols-1 sm:grid-cols-[130px_1fr_auto] gap-1 sm:gap-5 py-4 border-b border-border"
            >
              <span className="text-sm text-muted-foreground">{term}</span>
              <div>
                <h3 className="font-medium">{title}</h3>
                <p className="text-xs text-muted-foreground">
                  Teaching assistant · Brown University
                </p>
              </div>
              <span className="text-xs text-muted-foreground sm:pt-1">{code}</span>
            </div>
          ))}
        </div>
      </section>
      <section id="cv" className="section">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <SectionHeading number="05" title="Curriculum vitae" />
          <Button asChild variant="outline" className="mb-7">
            <a href={documents.cv} target="_blank" rel="noopener noreferrer">
              <Download />
              Download CV
            </a>
          </Button>
        </div>
        <div className="grid md:grid-cols-2 gap-10">
          <div>
            <p className="eyebrow mb-5">Education</p>
            {[
              ["2021–2026", "Ph.D., Linguistics", "Brown University"],
              ["2017–2019", "M.A., Linguistics", "Ewha Womans University"],
              [
                "2013–2017",
                "B.A., English Language & Literature",
                "Ewha Womans University · Summa cum laude",
              ],
            ].map(([date, degree, institution]) => (
              <div key={degree} className="mb-5">
                <p className="text-xs text-muted-foreground">{date}</p>
                <h3 className="font-medium">{degree}</h3>
                <p className="text-sm text-muted-foreground">{institution}</p>
              </div>
            ))}
          </div>
          <div>
            <p className="eyebrow mb-5">Research appointment</p>
            <p className="text-xs text-muted-foreground">2025–present</p>
            <h3 className="font-medium">Visiting researcher & research collaborator</h3>
            <p className="text-sm text-muted-foreground mt-1">
              Luxembourg Institute of Science and Technology
            </p>
            <Button asChild variant="link" className="px-0 mt-5">
              <a href={documents.dissertation} target="_blank" rel="noopener noreferrer">
                <FileText />
                Dissertation
                <ArrowUpRight />
              </a>
            </Button>
          </div>
        </div>
      </section>
      <section id="contact" className="section">
        <SectionHeading number="06" title="Let’s connect" />
        <p className="reading-width text-muted-foreground">
          I welcome conversations about semantics, pragmatics, and computational approaches to
          language.
        </p>
        <a
          href={`mailto:${email}`}
          className="text-link inline-flex items-center gap-3 text-lg mt-6"
        >
          <Mail className="size-4" />
          {email}
        </a>
        <p className="mt-4 text-sm text-muted-foreground">
          Brown University · Providence, Rhode Island
        </p>
        <div className="mt-4 flex flex-wrap gap-5">
          {profiles.map((p) => (
            <Button key={p.label} asChild variant="link" className="px-0">
              <a href={p.url} target="_blank" rel="noopener noreferrer">
                {p.label}
                <ArrowUpRight />
              </a>
            </Button>
          ))}
        </div>
      </section>
    </main>
  );
}
