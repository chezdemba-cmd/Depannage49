# Modules métier

Chaque dossier de `src/modules` possède une responsabilité fonctionnelle et une entrée publique (`index.ts`).

- `services` : catalogue et pages de services.
- `villes` : données et pages locales.
- `actualites` : catalogue et pages d’articles.
- `contact` : demande de devis et composants liés au contact.

Les routes de `src/app` composent ces modules sans importer leurs fichiers internes. Les composants génériques restent dans `src/components/ui` et les composants de mise en page dans `src/components/layout`.
