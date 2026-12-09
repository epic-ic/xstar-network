import { describe, expect, it } from 'vitest';
import { fill, partsOf } from './template.ts';

describe('partsOf', () => {
  it('splits the text from the placeholders, in order', () => {
    expect(partsOf('Read {title} on {outlet}.')).toEqual([
      { text: 'Read ', isPlaceholder: false },
      { text: 'title', isPlaceholder: true },
      { text: ' on ', isPlaceholder: false },
      { text: 'outlet', isPlaceholder: true },
      { text: '.', isPlaceholder: false },
    ]);
  });

  it('gives back text with no placeholders as it is', () => {
    expect(partsOf('About')).toEqual([{ text: 'About', isPlaceholder: false }]);
  });
});

describe('fill', () => {
  it('puts each value where its placeholder is', () => {
    expect(fill('{tested} of {planned} planned', { planned: '7,000', tested: '3,150' })).toBe('3,150 of 7,000 planned');
  });

  it('refuses a placeholder with no value', () => {
    expect(() => fill('Read on {outlet}', {})).toThrow('"Read on {outlet}" needs a value for {outlet}.');
  });
});
