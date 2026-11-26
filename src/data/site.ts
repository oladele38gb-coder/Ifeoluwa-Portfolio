// Central site config. Edit contact details, links and copy here.

export const site = {
  name: "Ifeoluwa Ajetomobi",
  shortName: "Ife",
  role: "Product Designer & Builder",
  url: "https://www.ifeoluwaajetomobi.xyz",
  description:
    "Ifeoluwa Ajetomobi is a product designer who helps startups make their digital products less confusing, more beautiful, and easier to find on Google.",
  location: { label: "Lagos, NG", timeZone: "Africa/Lagos" },
  available: true,
  email: "ifeoluwa5223@gmail.com",
  // International format, digits only (no +, no spaces).
  whatsapp: "2348063475332",
  whatsappMessage: "Hi Ife! I came across your portfolio and I'd love to chat about a project.",
  // Drop the real CV into /public/resume.pdf
  resume: "/resume.pdf",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/ifeoluwa-ajetomobi/" },
    { label: "Behance", href: "https://www.behance.net/ajetomoifeoluw" },
    { label: "Medium", href: "https://ifeoluwaajetomobi.medium.com/" },
  ],
  services: ["UI/UX Design", "AI Design & Dev", "WordPress Web Design", "SEO Content Writing"],
};

export const whatsappLink = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(site.whatsappMessage)}`;

export const nav = [
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/#contact" },
];
