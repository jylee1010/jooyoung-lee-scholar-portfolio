import cv from "@/assets/curriculum-vitae.pdf.asset.json";
import lrec from "@/assets/lrec2026.pdf.asset.json";
import sub from "@/assets/sub30.pdf.asset.json";
import lane from "@/assets/lane.pdf.asset.json";
import dissertation from "@/assets/dissertation.pdf.asset.json";
import semanticChange from "@/assets/semantic-change.pdf.asset.json";
import { withBase } from "@/lib/utils";
export const documents = {
  cv: withBase(cv.url),
  lrec: withBase(lrec.url),
  sub: withBase(sub.url),
  lane: withBase(lane.url),
  dissertation: withBase(dissertation.url),
  semanticChange: withBase(semanticChange.url),
};
export const email = "jooyounglee05@gmail.com";
export const profiles = [
  { label: "GitHub", url: "https://github.com/jylee1010" },
  { label: "Google Scholar", url: "https://scholar.google.com/citations?user=afiiQIkAAAAJ&hl=en" },
  { label: "LinkedIn", url: "https://www.linkedin.com/in/jooyoung-lee-phd-a701913a0/" },
];
export type Publication = {
  title: string;
  authors: string;
  year: number;
  type: "Conference Proceedings" | "Working Papers" | "Talks";
  venue: string;
  status?: string;
  pdf?: string;
  doi?: string;
};
export const publications: Publication[] = [
  {
    title: "Adverbs revisited: Enhancing WordNet coverage of adverbs with a supersense taxonomy",
    authors: "Lee, J., de Sá, J. M. C., & Pruski, C.",
    year: 2026,
    type: "Conference Proceedings",
    venue:
      "Proceedings of the Fifteenth Language Resources and Evaluation Conference (LREC 2026), pp. 4872–4880. ELRA.",
    pdf: documents.lrec,
    doi: "https://doi.org/10.63317/3usz5zfjpmqu",
  },
  {
    title: "The semantics and pragmatics of demonstrational like: A two-tiered approach",
    authors: "Lee, J.",
    year: 2026,
    type: "Conference Proceedings",
    venue: "Proceedings of Sinn und Bedeutung 30, pp. 622–636.",
    pdf: documents.sub,
  },
  {
    title: "Semantic change characterization with LLMs using rhetorics",
    authors: "de Sá, J. M. C., Lee, J., Da Silveira, M., & Pruski, C.",
    year: 2026,
    type: "Conference Proceedings",
    venue:
      "Proceedings of the 6th International Workshop on Computational Approaches to Language Change (LChange ’26), pp. 110–123.",
    pdf: documents.semanticChange,
  },
  {
    title: "LANE: Lexical adversarial negative examples for word sense disambiguation",
    authors: "de Sá, J. M. C., Lee, J., Pruski, C., & Da Silveira, M.",
    year: 2026,
    type: "Working Papers",
    venue: "Manuscript.",
    status: "Under review",
    pdf: documents.lane,
  },
  {
    title: "Sparse encoders for interpretable lexical semantic shift",
    authors: "de Sá, J. M. C., Lee, J., Pruski, C., & Da Silveira, M.",
    year: 2026,
    type: "Working Papers",
    venue: "Manuscript.",
    status: "Under review",
  },
  {
    title: "VADWordNet: Emotion values in WordNet",
    authors: "de Sá, J. M. C., Lee, J., Pruski, C., & Da Silveira, M.",
    year: 2026,
    type: "Working Papers",
    venue: "Manuscript.",
    status: "In preparation",
  },
  {
    title: "The semantics and pragmatics of demonstrational like: A two-tiered approach",
    authors: "Lee, J.",
    year: 2025,
    type: "Talks",
    venue:
      "Sinn und Bedeutung 30, LingDem special session. Goethe Universität Frankfurt, September 23.",
  },
  {
    title: "I’m like, “what is this?”: Semantic analysis of demonstrational like",
    authors: "Lee, J.",
    year: 2024,
    type: "Talks",
    venue: "Southern New England Workshop in Semantics. Harvard University, February 10.",
  },
  {
    title: "Demonstration and quotation: The case of A’ingae khen",
    authors: "AnderBois, S., & Lee, J.",
    year: 2023,
    type: "Talks",
    venue:
      "10th Conference on Indigenous Languages of Latin America (CILLA). University of Texas, November 9.",
  },
  {
    title: "Varieties of quotation in A’ingae",
    authors: "Lee, J., & AnderBois, S.",
    year: 2023,
    type: "Talks",
    venue: "SSILA Annual Meeting. Virtual, January 22.",
  },
  {
    title: "The effect of perceptual training on L2 learners’ perception of Korean back vowels",
    authors: "Lee, J.",
    year: 2018,
    type: "Conference Proceedings",
    venue:
      "Book of Abstracts of the 5th International Conference on Language and Literature. University of Cantabria.",
  },
];
export function filterPublications(type: string, year: string) {
  return publications.filter(
    (p) =>
      (type === "All types" || p.type === type) &&
      (year === "All years" || String(p.year) === year),
  );
}
export const courses = [
  ["Spring 2025", "Linguistic Field Methods", "LING 1870"],
  ["Fall 2024", "Introduction to Linguistics", "CLPS 0100"],
  ["Spring 2024", "Playing with Words", "CLPS 0350"],
  ["Fall 2023", "Introduction to Linguistics", "CLPS 0300"],
  ["Spring 2023", "Language and the Mind", "CLPS 0800"],
  ["Fall 2022", "Social and Moral Development", "CLPS 0620"],
];
