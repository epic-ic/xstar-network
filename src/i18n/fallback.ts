import { isLanguage, type Language } from './ui.ts';

export const languageOf = (id: string) => {
  const [folder, ...rest] = id.split('/');
  const slug = rest.join('/');
  if (!isLanguage(folder) || slug === '') {
    throw new Error(`"${id}" should be inside a language folder, like en/ or fr/.`);
  }
  return { language: folder, slug };
};

export const pathsFor = <Entry extends { id: string }>(entries: Entry[], language: Language) => {
  const versions = entries.map((entry) => ({ entry, ...languageOf(entry.id) }));
  const bySlug = Map.groupBy(versions, (version) => version.slug);

  return [...bySlug.values()].map((sameSlug) => {
    const shown = sameSlug.find((version) => version.language === language) ?? sameSlug[0];
    return {
      params: { slug: shown.slug },
      props: { entry: shown.entry, shownIn: shown.language },
    };
  });
};
