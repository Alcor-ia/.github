# Profil GitHub d'Alcoria

La page publique de [github.com/Alcor-ia](https://github.com/Alcor-ia) : `profile/README.md` et ses images dans `profile/images/`. GitHub l'affiche à tous les visiteurs de l'organisation tant que ce dépôt est public.

## Les textes
Ils viennent mot pour mot de la page d'accueil d'[alcoria.fr](https://alcoria.fr) (`apps/site/src/app/Accueil.jsx` du dépôt `alcoria.fr`). Un texte changé là-bas se change ici aussi. Comme sur le site, tout nouveau texte passe par les règles de `.claude/rules/copy.md` du dépôt du site.

## Les images
- `banniere.webp` : la scène `github-banniere` du studio 3D (`apps/site/src/3d/scenes/github-banniere.js` dans `alcoria.fr`), 8 s en boucle, 1600×500, avec le nom posé par-dessus.
- Les quatre offres : les scènes `audit-carte`, `offre-formation`, `offre-outils`, `offre-suivi` du site, en boucle, 800×500.
- `source/banniere-2560.jpg` : la bannière fixe en grand, pour d'autres usages (LinkedIn, présentation).
- `source/avatar.png` : l'image de l'organisation, le logo en 3D noir sur fond blanc (posée dans les réglages de l'organisation et sur la page LinkedIn le 6 décembre 2026).
- `source/logo-3d/` : le logo en 3D pour les comptes externes (avatars, variantes). Il sort de `apps/site/tools/logo-3d.js` dans `alcoria.fr` (`bun tools/logo-3d.js --export <dossier>`). Noir sur blanc pour l'usage courant, or sur nuit pour les bannières.

## Refaire la bannière
Avec `alcoria.fr` et ce dépôt côte à côte :
```
cd alcoria.fr/apps/site
bun tools/rendu-scene.js github-banniere --images $(bun -e "console.log(Array.from({length:160},(_,i)=>(i/20).toFixed(2)).join(','))") --w 1600 --h 500
cd ../../../.github
bun source/titre.js                       # calque du nom : .titre.png (2560×800)
```
Puis, avec ffmpeg : mettre le calque à 1600×500, le superposer aux 160 images (20 i/s) et encoder en WebP animé (`-c:v libwebp -quality 72 -loop 0`). Pour une image fixe : `bun source/titre.js <scene.png> <sortie>`.
