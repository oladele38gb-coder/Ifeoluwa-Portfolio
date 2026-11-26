export type Tool = {
  name: string;
  /** Transparent SVG of the mark */
  logo: string;
  note: string;
  /** 0 = inner ring (daily drivers), 1 = outer ring */
  ring: 0 | 1;
  size: "sm" | "md" | "lg";
  /** Colour of the sphere */
  sphere: string;
  /**
   * How the mark sits on the sphere:
   * a colour (e.g. "#fff") stamps the mark's shape in that colour,
   * "logo" shows the full-colour logo as-is (for multicolour marks)
   */
  mark: string;
  /** mark size on the sphere (default 0.5) */
  markScale?: number;
  /** false = left out of the orbit on phones (listed underneath instead) to keep it readable */
  mobile?: boolean;
};

export const tools: Tool[] = [
  // Inner ring: the daily drivers
  { name: "Figma", logo: "/tools/3d/figma.svg", note: "5 years · UI/UX & prototypes", ring: 0, size: "lg", sphere: "#1E1E1E", mark: "logo", markScale: 0.42 },
  { name: "WordPress", logo: "/tools/3d/wordpress.svg", note: "7 years · Marketing sites", ring: 0, size: "md", sphere: "#21759B", mark: "#ffffff", markScale: 0.6 },
  { name: "Claude Code", logo: "/tools/3d/claude.svg", note: "Research & building web apps", ring: 0, size: "lg", sphere: "#D97757", mark: "#ffffff", markScale: 0.56 },
  { name: "Kiro", logo: "/tools/3d/kiro-mono.svg", note: "Spec-driven AI builds", ring: 0, size: "md", sphere: "#9046FF", mark: "#ffffff" },
  { name: "Framer", logo: "/tools/3d/framer.svg", note: "Animated landing pages", ring: 0, size: "sm", sphere: "#0055FF", mark: "#ffffff", markScale: 0.44, mobile: false },
  { name: "Antigravity", logo: "/tools/3d/antigravity.svg", note: "Building AI-powered apps", ring: 0, size: "md", sphere: "#F4F2FA", mark: "logo", markScale: 0.56 },

  // Outer ring
  { name: "GitHub", logo: "/tools/3d/github.svg", note: "Version control & reviews", ring: 1, size: "lg", sphere: "#181717", mark: "#ffffff", markScale: 0.58 },
  { name: "Woo", logo: "/tools/3d/woocommerce.svg", note: "WooCommerce stores", ring: 1, size: "md", sphere: "#873EFF", mark: "#ffffff", markScale: 0.66 },
  { name: "Supabase", logo: "/tools/3d/supabase.svg", note: "Postgres backend", ring: 1, size: "md", sphere: "#3ECF8E", mark: "#ffffff" },
  { name: "Ahrefs", logo: "/tools/3d/ahrefs.svg", note: "SEO keyword research", ring: 1, size: "lg", sphere: "#FF8D00", mark: "#ffffff", markScale: 0.46 },
  { name: "Notion", logo: "/tools/3d/notion.svg", note: "Project management", ring: 1, size: "md", sphere: "#191919", mark: "#ffffff", markScale: 0.5 },
  { name: "Grok", logo: "/tools/3d/grok.svg", note: "Fast research", ring: 1, size: "sm", sphere: "#0B0B0B", mark: "#ffffff", markScale: 0.56, mobile: false },
  { name: "Vercel", logo: "/tools/3d/vercel.svg", note: "Deploys & previews", ring: 1, size: "md", sphere: "#000000", mark: "#ffffff", markScale: 0.46 },
  { name: "Sanity", logo: "/tools/3d/sanity.svg", note: "Headless CMS", ring: 1, size: "sm", sphere: "#F03E2F", mark: "#ffffff", markScale: 0.56, mobile: false },
  { name: "Firebase", logo: "/tools/3d/firebase.png", note: "Auth & realtime backend", ring: 1, size: "sm", sphere: "#1B2A41", mark: "logo", markScale: 0.74, mobile: false },
];
