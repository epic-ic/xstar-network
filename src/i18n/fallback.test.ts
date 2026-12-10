import { describe, expect, it } from 'vitest';
import { languageOf, pathsFor } from './fallback.ts';

const ABOUT_EN = { id: 'en/about' };
const ABOUT_FR = { id: 'fr/about' };
const TEAM_EN = { id: 'en/team' };
const DAKAR_FR = { id: 'fr/dakar-training' };

describe('languageOf', () => {
  it('reads the language from the folder and keeps the rest as the slug', () => {
    expect(languageOf('fr/about')).toEqual({ language: 'fr', slug: 'about' });
    expect(languageOf('en/2026/dakar')).toEqual({ language: 'en', slug: '2026/dakar' });
  });

  it('refuses an entry outside a language folder', () => {
    expect(() => languageOf('about')).toThrow('"about" should be inside a language folder, like en/ or fr/.');
    expect(() => languageOf('de/about')).toThrow('"de/about" should be inside a language folder');
    expect(() => languageOf('en/')).toThrow('"en/" should be inside a language folder');
  });
});

describe('pathsFor', () => {
  it('uses the version written in that language when there is one', () => {
    expect(pathsFor([ABOUT_EN, ABOUT_FR], 'fr')).toEqual([
      { params: { slug: 'about' }, props: { entry: ABOUT_FR, shownIn: 'fr' } },
    ]);
  });

  it('falls back to English on a French page', () => {
    expect(pathsFor([ABOUT_EN, TEAM_EN], 'fr')).toEqual([
      { params: { slug: 'about' }, props: { entry: ABOUT_EN, shownIn: 'en' } },
      { params: { slug: 'team' }, props: { entry: TEAM_EN, shownIn: 'en' } },
    ]);
  });

  it('falls back to French on an English page', () => {
    expect(pathsFor([DAKAR_FR], 'en')).toEqual([
      { params: { slug: 'dakar-training' }, props: { entry: DAKAR_FR, shownIn: 'fr' } },
    ]);
  });

  it('gives no paths when there are no entries', () => {
    expect(pathsFor([], 'en')).toEqual([]);
  });
});
