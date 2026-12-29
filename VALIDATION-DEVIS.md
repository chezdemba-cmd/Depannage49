# Revue locale Dépannage 49

Le parcours professionnel est intégré à /clients#partenariat. Les mêmes champs apparaissent sur /contact et dans #devis en choisissant Professionnel. Vérifier les disponibilités par téléphone. Aucun engagement de délai.

## Avant toute publication

- Confirmer les prestations, communes, horaires, possibilité de compte rendu photo et conditions de partenariat. Valider le numéro WhatsApp en interne.
- Compléter la grille ci-dessous avec date, périmètre et validation de Demba. Ne publier que les montants validés.
- Pour chaque chantier, vérifier la provenance et le droit de diffusion, retirer les coordonnées, visages et métadonnées. Préparer deux images WebP de même cadrage et un bilan du besoin, de la solution et des limites dans projets de /realisations. Pour les retours, vérifier texte, source et accord avant de compléter avis de /temoignages, puis rétablir indexation et sitemap. Toute statistique exige période, effectif et méthode.

| Poste | À confirmer | Montant validé |
|---|---|---|
| Intervention | Taux, unité et minimum facturé | |
| Déplacement | Communes, zones, aller-retour | |
| Majorations | Urgence et créneaux concernés | |
| Pièces | Fourniture, consommables et exclusions | |
| Devis | Frais éventuels, validité, HT/TTC, accord préalable | |
| Exemples | Fixation TV, montage de meuble, passage régulier par site | |

## Envoi et recette

Le navigateur appelle /api/devis. La route Node relaie vers FormSubmit AJAX à destinataire fixe, en JSON ou multipart avec une photo JPEG nettoyée par Sharp. Aucun stockage applicatif ni clé client. Le prestataire externe et la boîte destinataire traitent les données. Ne pas journaliser les corps. La limite de 30 requêtes par minute est partagée par processus, volatile et non distribuée. Vérifier la limite du proxy pour 3 064 000 octets et le délai serveur de 180 secondes.

Aucun secret ajouté. Avant d’autoriser le nouveau flux, contrôler avec le propriétaire le statut d’activation FormSubmit pour le domaine et la boîte existante. Si nécessaire, faire valider par le propriétaire le lien d’activation officiel reçu. Vérifier en environnement autorisé que le relais serveur, la protection CAPTCHA et les pièces jointes AJAX sont acceptés. Une réponse positive indique uniquement une acceptation, jamais une preuve de réception. En cas de doute vérifier la boîte avant toute relance. Les brouillons et WhatsApp nécessitent une action manuelle.

Pour reproduire localement, exécuter npm ci, npm run check, node --import tsx --test scripts/article.test.ts src/modules/contact/*.test.ts puis npm run build. Les tests injectent une livraison fictive. Pour la recette visuelle avec npm start, intercepter /api/devis avant toute soumission et répondre successivement HTTP 502 avec {"result":"unconfirmed"} puis HTTP 200 avec {"result":"accepted"}. Vérifier la conservation puis l’effacement des champs sur les trois parcours. Ne pas tester un envoi réel.
