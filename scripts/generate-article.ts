import fs from 'fs/promises';
import path from 'path';
import * as dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });
import OpenAI from 'openai';
import { actualitesData } from '../src/modules/actualites';
import { addArticle, prepareArticle } from './article';

const CATEGORIES = ["Plomberie", "Électricité", "Chauffage & Clim", "Vitrerie", "Serrurerie"];

async function generateArticle() {
  if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'votre_cle_api_ici') {
    console.error("ERREUR : Veuillez configurer OPENAI_API_KEY dans le fichier .env.local à la racine du projet.");
    process.exit(1);
  }

  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  const category = CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)];
  console.log(`Génération d'un article pour la catégorie : ${category}...`);

  try {
    // 1. Lire l'historique pour garantir l'unicité
    const actualitesPath = path.join(process.cwd(), 'src', 'modules', 'actualites', 'data.ts');
    const source = await fs.readFile(actualitesPath, 'utf8');
    const existingTitles = Object.values(actualitesData).map(article => article.title);

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: `Tu es un expert en maintenance de bâtiment (plombier, électricien, chauffagiste, vitrier, serrurier) travaillant pour l'entreprise "Dépannage 49" située à Angers et ses alentours.
          Tu dois rédiger un article de blog/conseil de haute qualité, clair, instructif et professionnel pour la catégorie "${category}".

          RÈGLE ABSOLUE D'UNICITÉ : Voici les titres des articles DÉJÀ publiés sur le site : [${existingTitles.join(' | ')}].
          Tu dois OBLIGATOIREMENT choisir un sujet 100% INÉDIT qui ne répète pas ces thèmes. Trouve un nouvel angle, un nouveau problème courant ou un nouveau conseil.

          L'article doit être divisé en paragraphes clairs.
          Génère le résultat au format JSON avec les clés suivantes :
          - title (titre accrocheur et utile pour le lecteur)
          - description (résumé de 2-3 lignes)
          - content (tableau de chaînes de caractères, un élément par paragraphe, 4 à 6 paragraphes au total)
          - seoTitle (titre SEO de moins de 60 caractères, incluant "Angers" ou "Dépannage 49")
          - seoDescription (description SEO de moins de 160 caractères)
          Ne renvoie QUE le JSON valide.`
        }
      ],
      response_format: { type: "json_object" }
    });

    const responseContent = completion.choices[0].message.content;
    if (!responseContent) throw new Error("Réponse vide de l'IA");

    const articleData = prepareArticle(JSON.parse(responseContent), actualitesData);
    const { slug } = articleData;
    const date = new Date().toISOString().split('T')[0]; // Date du jour (YYYY-MM-DD)

    console.log(`Texte généré avec succès : "${articleData.title}"`);
    console.log("Génération de l'image d'illustration en cours...");

    // 2. Générer l'image
    let imageUrl = "";
    try {
      const prompt = encodeURIComponent(`A professional, highly realistic photograph illustrating: ${articleData.title}. Maintenance and repair business context. No text in the image.`);
      const tempUrl = `https://image.pollinations.ai/prompt/${prompt}?width=1024&height=1024&nologo=true`;

      console.log("Téléchargement de l'image...");
      const imgResponse = await fetch(tempUrl, { signal: AbortSignal.timeout(30000) });
      if (!imgResponse.ok) throw new Error("Erreur de téléchargement");
      const imgBuffer = Buffer.from(await imgResponse.arrayBuffer());
      const ext = imgBuffer.subarray(0, 8).toString("hex") === "89504e470d0a1a0a" ? "png"
        : imgBuffer.subarray(0, 3).toString("hex") === "ffd8ff" ? "jpg" : null;
      if (!ext || imgBuffer.length > 8 * 1024 * 1024) throw new Error("Illustration non valide");
      const localPath = `/images/actualites/${slug}.${ext}`;
      const absolutePath = path.join(process.cwd(), 'public', localPath);
      await fs.mkdir(path.dirname(absolutePath), { recursive: true });
      await fs.writeFile(absolutePath, imgBuffer, { flag: 'wx' });
      imageUrl = localPath;
      console.log("Image générée et sauvegardée localement avec succès !");
    } catch (imgError) {
      console.error("Erreur lors de la génération de l'image :", imgError);
      // On continue même sans image
    }

    const newArticle = { ...articleData, date, category, imageUrl };
    await fs.writeFile(actualitesPath, addArticle(source, newArticle), 'utf8');
    const url = `https://www.depannage49.com/actualites/${slug}`;
    if (process.env.GITHUB_ENV) {
      await fs.appendFile(process.env.GITHUB_ENV, `ARTICLE_URL=${url}\n`, 'utf8');
    }
    console.log("Article prêt pour validation", url);
  } catch (error) {
    console.error("Échec de la génération", error instanceof Error ? error.message : "erreur inconnue");
    process.exitCode = 1;
  }
}

generateArticle();
