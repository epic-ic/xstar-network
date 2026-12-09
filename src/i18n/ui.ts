import { fill } from './template.ts';

export const LANGUAGES = ['en', 'fr'] as const;

export type Language = (typeof LANGUAGES)[number];

export const LANGUAGE_NAMES: Record<Language, string> = {
  en: 'English',
  fr: 'Français',
};

// This is the wording for the site, like for its menu and the notes. While pages and posts are in src/content
// The keys are set with English, and then other languages need to have the same ones or else check:types would fail.
const en = {
  'site.name': 'xSTAR',
  'nav.label': 'Main',
  'nav.about': 'About',
  'languages.label': 'Language',
  'home.building': 'The new xSTAR website is being built here. Until it is ready, the current site is at {site}.',
  'fallback.en': 'This page is not available in French yet, so it is shown in English.',
  'fallback.fr': 'This page is not available in English yet, so it is shown in French.',
};

export type Key = keyof typeof en;

const fr: Record<Key, string> = {
  'site.name': 'xSTAR',
  'nav.label': 'Principal',
  'nav.about': 'À propos',
  'languages.label': 'Langue',
  'home.building': 'Le nouveau site de xSTAR est en cours de construction ici. En attendant, le site actuel se trouve à l\'adresse {site}.',
  'fallback.en': 'Cette page n\'est pas encore disponible en français, elle est donc affichée en anglais.',
  'fallback.fr': 'Cette page n\'est pas encore disponible en anglais, elle est donc affichée en français.',
};

export const STRINGS: Record<Language, Record<Key, string>> = { en, fr };

export const isLanguage = (value: string): value is Language =>
  (LANGUAGES as readonly string[]).includes(value);

export const translator = (language: Language) => (key: Key, values: Record<string, string> = {}) =>
  fill(STRINGS[language][key], values);
