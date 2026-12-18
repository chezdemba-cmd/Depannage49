import type { ActualiteData } from "../src/modules/actualites";

type Draft = Pick<ActualiteData, "title" | "description" | "content" | "seoTitle" | "seoDescription">;

function validText(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0 && !value.includes("<");
}

export function prepareArticle(input: unknown, existing: Record<string, ActualiteData>) {
  const draft = input as Partial<Draft> | null;
  if (!draft || !validText(draft.title) || !validText(draft.description)
      || !validText(draft.seoTitle) || !validText(draft.seoDescription)
      || !Array.isArray(draft.content) || draft.content.length < 4
      || draft.content.length > 6 || !draft.content.every(validText)) {
    throw new Error("Article incomplet ou contenu non valide");
  }

  const slug = draft.title.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const title = draft.title.trim();
  if (!slug || slug.length > 150 || slug in existing
      || Object.values(existing).some(a => a.title.trim().toLowerCase() === title.toLowerCase())) {
    throw new Error("Identifiant non valide ou article déjà publié");
  }
  return {
    slug, title, description: draft.description.trim(),
    content: draft.content, seoTitle: draft.seoTitle, seoDescription: draft.seoDescription,
  };
}

export function addArticle(source: string, article: ActualiteData): string {
  // N'insérer que dans le dictionnaire, jamais après une fonction ajoutée en fin de fichier.
  const end = source.search(/^};\s*export const getActualitesList\b/m);
  if (end < 0 || !source.slice(0, end).includes("export const actualitesData:")) {
    throw new Error("Structure du module actualités inattendue");
  }
  const prefix = source.slice(0, end).trimEnd();
  const separator = prefix.endsWith(",") || prefix.endsWith("{") ? "" : ",";
  const json = JSON.stringify(article, null, 2).replaceAll("\n", "\n  ");
  return prefix + separator + "\n  " + JSON.stringify(article.slug) + ": " + json + "\n" + source.slice(end);
}
