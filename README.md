# Site vitrine CCTeam

Site statique présentant l'application mobile **CCTeam** (club de moto sur circuit).
Construit avec [Astro](https://astro.build) et [Tailwind CSS](https://tailwindcss.com).

## Développement

```
npm install
npm run dev      # http://localhost:4321
npm run build    # génère le site dans dist/
npm run preview  # sert dist/ en local
```

## Où modifier quoi

| Quoi | Où |
|---|---|
| Lien Play Store, titre, description, **informations légales** | `src/config.ts` |
| Couleurs, polices, animations | `src/styles/global.css` |
| Page d'accueil (textes, sections) | `src/pages/index.astro` |
| Pages légales | `src/pages/mentions-legales.astro`, `src/pages/confidentialite.astro` |
| Captures d'écran | `src/assets/screens/` : les `.png` (1080×2340) viennent de la fiche Play Store, les `.jpg` (277×600) de `ccteam-flutter/doc` |
| Couvertures des circuits | `src/assets/tracks/` (un fichier ajouté apparaît automatiquement dans le bandeau) |
| Domaine du site | `site` dans `astro.config.mjs` |

Pour mettre à jour une capture d'écran, remplacez simplement le fichier du même nom
dans `src/assets/screens/` : Astro régénère les images optimisées au build.

## Déploiement (Docker)

```
docker compose up -d --build
```

Le site est servi par Caddy sur le port 80 du conteneur (8080 sur l'hôte par défaut,
voir `docker-compose.yml`). Le TLS est laissé au reverse proxy placé devant.
