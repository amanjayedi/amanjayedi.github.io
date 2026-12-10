export type Block =
  | { p: string }
  | { h: string }
  | { img: string; cap?: string }
  | { pair: [string, string]; caps?: [string, string] }
  | { video: string; youtube?: string; src?: string; sound?: boolean }
  | { vpair: [string, string]; caps: [string, string] };

export type Paper = { title: string; venue: string; year: string; url?: string; note?: string };

export type Entry = {
  slug: string;
  title: string;
  full?: string;
  year: string;
  short: string;
  cover: string;
  theme?: string;
  authors: string;
  meta?: string;
  blocks: Block[];
  info: { label: string; items: (string | { text: string; href: string })[] }[];
  papers?: Paper[];
};
