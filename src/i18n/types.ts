import type { ImageMetadata } from 'astro';

export type Lang = 'es' | 'en';
export interface Link { label: string; href: string }
export interface Shot { src: ImageMetadata; alt: string; caption?: string }
export interface Story {
  problem: string;
  mine: string[];
  team: string;
  flow: { name: string; note: string }[];
  decisions: { title: string; why: string }[];
  limits: string[];
}
export interface Project {
  id: string;
  brand: string;
  sub: string;
  story?: Story;
  name: string;
  tag: string;
  what: string;
  did: string[];
  result: string;
  scope?: string;
  highlights: { value: string; label: string }[];
  stack: string[];
  links: Link[];
  shots: Shot[];
}
export interface Content {
  lang: Lang;
  htmlLang: string;
  path: string;
  altPath: string;
  title: string;
  description: string;
  ogLocale: string;
  ui: Record<string, string>;
  hero: { role: string; value: string; meta: string };
  about: string[];
  facts: { stackLabel: string; stack: string[]; focusLabel: string; focus: string; langLabel: string; langs: string };
  projects: Project[];
  experience: { role: string; context: string; place: string; status: string; bullets: string[]; note: string };
  achievements: { place: string; detail: string }[];
  skills: { group: string; items: string }[];
  cv: { href: string; file: string };
}
