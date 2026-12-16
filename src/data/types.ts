export type Inline = string | { a: string; href: string };

export type Block =
  | { type: "p"; parts: Inline[] }
  | { type: "h3"; text: string }
  | { type: "ul"; items: { title?: string; text: string }[] }
  | { type: "ol"; items: { title?: string; text: string }[] };

export interface Faq {
  q: string;
  a: string;
}

export interface Page {
  slug: string;
  kind: "generator" | "legal";
  title: string;
  description: string;
  h1: string;
  crumb: string;
  eyebrow?: string;
  preset?: string;
  mockup?: "instagram" | "tattoo" | "whatsapp";
  defaultStyle?: string;
  tattooTools?: boolean;
  article?: { h2: string; blocks: Block[] };
  faqs?: Faq[];
  blocks?: Block[];
}
