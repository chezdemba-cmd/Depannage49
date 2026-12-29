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

Le navigateur appelle /api/devis. Sans photo, la route Node relaie le devis en JSON vers FormSubmit AJAX. Avec une photo, la route valide les champs et réencode le fichier en JPEG avec Sharp. Elle renvoie le formulaire préparé au navigateur avec les en-têtes X-Quote « prepared » et Cache-Control « no-store ». Cette étape ne livre aucun e-mail. Le navigateur soumet ensuite le fichier au formulaire natif de FormSubmit, à destination fixe de 49depannage@gmail.com. Le visiteur termine la vérification anti-robot. La page /contact/retour peut être visitée directement et ne certifie aucune livraison.

Aucun stockage applicatif ni clé client. Le prestataire externe et la boîte destinataire traitent les données. Ne pas journaliser les corps. La limite de 30 requêtes par minute est partagée par processus, volatile et non distribuée. Vérifier la limite du proxy pour 3 064 000 octets et le délai serveur de 180 secondes.

Vérifier en environnement autorisé que le relais serveur, la protection CAPTCHA et les pièces jointes natives fonctionnent. Contrôler le destinataire, le contenu et l’ouverture de la pièce jointe dans la boîte avant toute publication. Une réponse HTTP positive ne prouve aucune réception. Ne pas relancer une demande incertaine. Les brouillons et WhatsApp nécessitent une action manuelle.

Exécuter npm ci, npm run check, node --import tsx --test scripts/article.test.ts src/modules/contact/*.test.ts puis npm run build. Les tests injectent une livraison fictive. Pour une recette hors ligne avec npm start, bloquer tout trafic vers FormSubmit avant le premier clic. Sans photo, intercepter /api/devis et répondre successivement HTTP 502 avec {"result":"unconfirmed"} puis HTTP 200 avec {"result":"accepted"}. Avec une photo, laisser fonctionner la préparation locale et rediriger le POST natif vers un récepteur local de test. Vérifier le JPEG, le destinataire attendu, le CAPTCHA actif, la redirection et l’absence de double envoi.
