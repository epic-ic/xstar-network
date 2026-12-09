import { describe, expect, it } from 'vitest';
import { partsOf } from './template.ts';
import { isLanguage, LANGUAGES, STRINGS, translator, type Key } from './ui.ts';

const placeholdersIn = (template: string) =>
  partsOf(template).filter((part) => part.isPlaceholder).map((part) => part.text).sort();

describe('translator', () => {
  it('gives the string in the language asked for', () => {
    expect(translator('en')('nav.about')).toBe('About');
    expect(translator('fr')('nav.about')).toBe('À propos');
  });

  it('has a different French string for everything that is not a name', () => {
    const english = translator('en');
    const french = translator('fr');
    expect(french('languages.label')).not.toBe(english('languages.label'));
    expect(french('site.name')).toBe(english('site.name'));
  });

    it('fills in the placeholders', () => {
    expect(translator('en')('home.building', { site: 'example.org' })).toContain('the current site is at example.org.');
  });
});

describe('STRINGS', () => {
  it.each(Object.keys(STRINGS.en) as Key[])('has the same placeholders in English and French for %s', (key) => {
    expect(placeholdersIn(STRINGS.fr[key])).toEqual(placeholdersIn(STRINGS.en[key]));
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
