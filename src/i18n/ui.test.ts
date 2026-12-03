import { describe, expect, it } from 'vitest';
import { isLanguage, LANGUAGES, translator } from './ui.ts';

describe('translator', () => {
  it('gives the string in the language asked for', () => {
    expect(translator('en')('nav.about')).toBe('About');
    expect(translator('fr')('nav.about')).toBe('À propos');
  });

  it('has a different French string for everything that is not a name', () => {
    const english = translator('en');
    const french = translator('fr');
    expect(french('fallback.en')).not.toBe(english('fallback.en'));
    expect(french('site.name')).toBe(english('site.name'));
  });
});

describe('isLanguage', () => {
  it('accepts every language the site has', () => {
    expect(LANGUAGES.every(isLanguage)).toBe(true);
  });

  it('refuses anything else', () => {
    expect(isLanguage('de')).toBe(false);
    expect(isLanguage('EN')).toBe(false);
    expect(isLanguage('')).toBe(false);
  });
});
