// ⚠️ PLACEHOLDER REVIEWS — replace with real client testimonials before launch.
// Set `placeholder: false` (or delete the flag) on each real one; the "Sample" badge disappears.

export type Review = {
  quote: string;
  name: string;
  title: string;
  initials: string;
  placeholder?: boolean;
};

export const reviews: Review[] = [
  {
    quote:
      "Ife took a messy internal tool and turned it into something our customers actually use on their own. Support calls dropped within weeks of launch.",
    name: "Client name",
    title: "Head of Operations, Fintech company",
    initials: "CN",
    placeholder: true,
  },
  {
    quote:
      "Rare mix of designer and builder. She designed our site, wrote the SEO copy and shipped it, and we started ranking for terms we'd never shown up for.",
    name: "Client name",
    title: "Founder, Healthcare startup",
    initials: "CN",
    placeholder: true,
  },
  {
    quote:
      "Fast, thoughtful and easy to work with. Every decision came with a reason, and the handoff files were the cleanest our developers had seen.",
    name: "Client name",
    title: "Product Manager, EdTech",
    initials: "CN",
    placeholder: true,
  },
  {
    quote:
      "We came with a rough idea and left with a live product. Ife asked the right questions early, which saved us weeks later on.",
    name: "Client name",
    title: "Co-founder, SaaS",
    initials: "CN",
    placeholder: true,
  },
];
