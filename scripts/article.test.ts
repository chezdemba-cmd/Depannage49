import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { actualitesData } from "../src/modules/actualites";
import { addArticle, prepareArticle } from "./article";

const draft = {
  title: "Test local – électricité à Angers", description: "Essai hors ligne",
  content: ["Un", "Deux", "Trois", "Quatre"], seoTitle: "Essai Angers", seoDescription: "Essai",
};

test("insère un article dans le module sans écrire de fichier", () => {
  const source = readFileSync("src/modules/actualites/data.ts", "utf8");
  const article = { ...prepareArticle(draft, actualitesData), category: "Électricité", date: "2026-01-01" };
  assert.equal(article.slug, "test-local-electricite-a-angers");
  const updated = addArticle(source, article);
  assert.ok(updated.includes(JSON.stringify(article.slug) + ": {"));
  assert.equal(updated.slice(updated.indexOf("export const getActualitesList")), source.slice(source.indexOf("export const getActualitesList")));
  assert.throws(() => addArticle("export const autre = {};", article));
  assert.throws(() => prepareArticle(draft, { [article.slug]: article }));
  assert.throws(() => prepareArticle({ ...draft, title: Object.values(actualitesData)[0].title }, actualitesData));
});

test("refuse les réponses incomplètes, le balisage et les identifiants invalides", () => {
  for (const invalid of [null, {}, { content: ["Un"] }, { content: [1, 2, 3, 4] },
    { title: "---" }, { title: "constructor" }, { description: "</script>" }, { seoTitle: " " }]) {
    assert.throws(() => prepareArticle(invalid && Object.keys(invalid).length ? { ...draft, ...invalid } : invalid, actualitesData));
  }
});
