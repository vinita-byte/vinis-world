// The single content source. HTML pages, llms files, sitemap and (later) the 3D scene all read this.
// null means "not supplied yet". In development it shows as a visible [TBC] marker; in production it is hidden.
// Adding a project means editing this file only.

export type Project = {
  slug: string;
  title: string;
  line: string; // one line on what it is
  result: string | null; // the proof; needs a source Vinita can point to
  resultSource: string | null;
  link: string | null;
  hold?: string; // reason it must not appear yet; held projects are excluded everywhere
  candidate?: boolean; // Builds shortlist, Vinita picks the final set
};

export type Channel = {
  slug: string;
  name: string;
  tagline: string;
  plays: string; // what plays on this channel
  seoTitle: string;
  seoDescription: string;
  song: string | null; // track file, none supplied yet
  projects: Project[];
};

export const person = {
  name: "Vinita Mathreja",
  role: "Makes AI assisted content, brands and websites",
  bio: null as string | null, // one line bio, not supplied yet
  email: null as string | null, // public contact email, not supplied yet
  booking: "https://calendly.com/vinitamathreja/30min",
  // Profile links. null until Vinita supplies them.
  links: {
    WhatTheWeb: "https://whattheweb.co.in" as string | null,
    GitHub: "https://github.com/vinita-byte" as string | null,
    LinkedIn: null as string | null,
    "Hugging Face": null as string | null,
    "DEV Community": null as string | null,
    Figma: null as string | null,
  },
};

export const channels: Channel[] = [
  {
    slug: "words",
    name: "Words",
    tagline: "Content that search engines and AI answers can find, read and quote.",
    plays: "AEO and SEO content, copywriting, humanising AI drafts, explainers for vibe coders.",
    seoTitle: "Words at Vini’s World: AEO, SEO and AI content writing by Vinita Mathreja",
    seoDescription:
      "AEO and SEO content, copywriting, humanised AI drafts and explainers for vibe coders, written by Vinita Mathreja.",
    song: null,
    projects: [
      {
        slug: "whattheweb-search-growth",
        title: "WhatTheWeb search growth",
        line: "AEO and SEO content for the WhatTheWeb site.",
        result: "Clicks went from 123 to 212 and impressions from 7.32K to 15.1K in a 28 day comparison (Dec 11).",
        resultSource: null, // TBC: where this comparison comes from
        link: "https://whattheweb.co.in",
      },
      {
        slug: "backend-series",
        title: "The backend series",
        line: "Ten articles on backend basics, tied together by a hub page.",
        result: null,
        resultSource: null,
        link: null,
      },
    ],
  },
  {
    slug: "brands",
    name: "Brands",
    tagline: "Identities with a point of view, from archetype to brand book.",
    plays: "Brand identity, archetypes, brand books, mascots and design systems.",
    seoTitle: "Brands at Vini’s World: brand books, archetypes and mascots by Vinita Mathreja",
    seoDescription:
      "Brand identity, archetypes, brand books, mascots and design systems made by Vinita Mathreja.",
    song: null,
    projects: [
      {
        slug: "alpha-chain-brand-book",
        title: "Alpha Chain brand book",
        line: "A brand book for Alpha Chain.",
        result: null,
        resultSource: null,
        link: "https://alphachain-brand-book.vercel.app",
      },
      {
        slug: "whattheweb-brand-book",
        title: "WhatTheWeb brand book",
        line: "A brand book for WhatTheWeb.",
        result: null,
        resultSource: null,
        link: null,
      },
      {
        slug: "happy-go-lucky-brand-book",
        title: "Happy Go Lucky brand book",
        line: "A brand book for Happy Go Lucky.",
        result: null,
        resultSource: null,
        link: "https://happy-go-lucky-brand-book.vercel.app",
        hold: "Client go ahead for Happy Go Lucky not confirmed yet",
      },
      {
        slug: "brand-saga",
        title: "Brand Saga",
        line: "An archetype builder that walks you through the twelve brand archetypes.",
        result: null,
        resultSource: null,
        link: "https://branding-saga.vercel.app",
      },
      {
        slug: "websaurus",
        title: "WebSaurus mascot",
        line: "A T rex mascot for WhatTheWeb, drawn and animated.",
        result: null,
        resultSource: null,
        link: "https://websaurus-lottie.vercel.app",
      },
    ],
  },
  {
    slug: "social-and-video",
    name: "Social and Video",
    tagline: "Banners, carousels, reels and explainers that move.",
    plays: "Banners, carousels, reels, tutorial and explainer videos.",
    seoTitle: "Social and Video at Vini’s World: banners, carousels and reels by Vinita Mathreja",
    seoDescription:
      "Banner styles, carousel systems, reels and explainer videos made by Vinita Mathreja.",
    song: null,
    projects: [
      {
        slug: "banner-styles",
        title: "Banner styles",
        line: "A library of banner styles.",
        result: "60+ banner styles.",
        resultSource: null,
        link: null,
      },
      {
        slug: "whattheweb-carousels",
        title: "WhatTheWeb carousel system",
        line: "A repeatable carousel system for WhatTheWeb.",
        result: null,
        resultSource: null,
        link: null,
      },
      {
        slug: "video-cuts",
        title: "Selected video cuts",
        line: "Reels, tutorials and explainers.",
        result: null,
        resultSource: null,
        link: null,
      },
    ],
  },
  {
    slug: "builds",
    name: "Builds",
    tagline: "Websites, stores and interactive pieces, shipped.",
    plays: "Websites, stores and interactive pieces. The best five or six only.",
    seoTitle: "Builds at Vini’s World: websites, stores and interactive pieces by Vinita Mathreja",
    seoDescription:
      "Websites, stores and interactive pieces built by Vinita Mathreja with AI assisted code.",
    song: null,
    projects: [
      { slug: "happy-go-lucky", title: "Happy Go Lucky", line: "A gifting store.", result: null, resultSource: null, link: null, candidate: true, hold: "Confirm the store is fully live and the client agrees before featuring it" },
      { slug: "adverie", title: "Adverie", line: "A website.", result: null, resultSource: null, link: null, candidate: true },
      { slug: "ferrari-world", title: "Ferrari World", line: "An interactive piece.", result: null, resultSource: null, link: null, candidate: true },
      { slug: "aliencontent", title: "AlienContent", line: "An agency site with a Mars hero.", result: null, resultSource: null, link: null, candidate: true },
      { slug: "stackquest", title: "StackQuest", line: "A game that teaches DevOps through terminal missions.", result: null, resultSource: null, link: null, candidate: true },
      { slug: "petal-ui-atlas", title: "Petal UI Atlas", line: "A reference of UI components with AI prompts.", result: null, resultSource: null, link: null, candidate: true },
    ],
  },
  {
    slug: "backstage",
    name: "Backstage",
    tagline: "The tooling behind the work: skills, workflows and plugins.",
    plays: "Claude skills, AI workflows, voice assistants and WordPress plugins.",
    seoTitle: "Backstage at Vini’s World: Claude skills, AI workflows and plugins by Vinita Mathreja",
    seoDescription:
      "Claude skills, AI workflows, voice assistants and WordPress plugins built by Vinita Mathreja.",
    song: null,
    projects: [
      { slug: "skills-toolkit", title: "Skills toolkit", line: "A set of Claude skills.", result: null, resultSource: null, link: null },
      { slug: "instagram-content-pipeline", title: "Instagram content pipeline", line: "An AI workflow for Instagram content.", result: null, resultSource: null, link: null },
      { slug: "trends-and-reddit-workflow", title: "Trends and Reddit workflow", line: "An AI workflow for trends and Reddit research.", result: null, resultSource: null, link: null },
      { slug: "insta-harness", title: "insta harness", line: "A tool for Instagram work.", result: null, resultSource: null, link: null },
      { slug: "voice-assistant", title: "Voice assistant", line: "A voice assistant.", result: null, resultSource: null, link: null },
      { slug: "wordpress-plugins", title: "WordPress plugins", line: "Plugins for WordPress.", result: null, resultSource: null, link: null },
    ],
  },
];

export const credits = {
  tools: null as string[] | null, // tools list, not supplied yet
  thanks: null as string | null, // thanks, not supplied yet
  stub: "Next showing: you and me",
};

// Held projects never appear anywhere.
export const visible = (c: Channel) => c.projects.filter((p) => !p.hold);
export const getChannel = (slug: string) => channels.find((c) => c.slug === slug);
export const profileLinks = () =>
  Object.entries(person.links).filter((e): e is [string, string] => !!e[1]);

// A number only ships once it has a source Vinita can point to. In development it still shows, with a marker.
export const shownResult = (p: Project) =>
  p.result && (p.resultSource || process.env.NODE_ENV !== "production") ? p.result : null;

// Plain data for the client theatre, so no held project or unsourced number reaches the browser.
export const theatreData = () =>
  channels.map((c) => ({
    slug: c.slug, name: c.name, tagline: c.tagline, plays: c.plays,
    projects: visible(c).map((p) => ({ slug: p.slug, title: p.title, line: p.line, result: shownResult(p), link: p.link })),
  }));
export type TheatreChannel = ReturnType<typeof theatreData>[number];
