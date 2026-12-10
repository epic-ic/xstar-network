export const partsOf = (template: string) =>
  template.split(/\{(\w+)\}/).map((text, index) => ({ text, isPlaceholder: index % 2 === 1 }));

export const fill = (template: string, values: Record<string, string>) =>
  partsOf(template)
    .map(({ text, isPlaceholder }) => {
      if (!isPlaceholder) return text;
      if (!Object.hasOwn(values, text)) throw new Error(`"${template}" needs a value for {${text}}.`);
      return values[text];
    })
    .join('');
