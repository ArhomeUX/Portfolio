# Portfolio de Mathilde

Ce fichier contient les consignes à suivre pour travailler sur ce projet.
Il peut être visible publiquement sur GitHub : ne rien y écrire de personnel ou de confidentiel.

## Le projet

- **Propriétaire** : Mathilde, UX designer. Elle n'est pas développeuse.
- **Objectif** : trouver un emploi.
- **Public** : responsables design (lead, head of design). Ils regardent surtout la démarche, les choix et les apprentissages.
- **Langues** : français (à la racine) et anglais (dossier `en/`).
- **Ton** : sobre et précis. Phrases courtes, pas de superlatif.
- **Style** : éditorial, dans l'esprit d'un catalogue de vente. Drouot.com (élégance) et poucedigital.com (structure) sont des inspirations : ne copier ni leurs polices ni leurs pages.

## Règles à toujours respecter

1. **Expliquer sans jargon.** Répondre en français, avec des mots simples. Si un terme technique est indispensable, le définir en une phrase.
2. **Demander avant de publier.** Aucun envoi sur GitHub ni mise en ligne sans accord explicite de Mathilde, à chaque fois.
3. **Ne jamais inventer** d'expérience, de projet, de résultat, de témoignage ni de chiffre. Tout vient de Mathilde.
4. **Ne jamais inclure de donnée confidentielle** : nom de client non autorisé, document interne, donnée d'utilisateur, visage ou nom de participant. En cas de doute, demander.
5. **Signaler les textes provisoires.** Quand une information manque, utiliser le composant « Texte à compléter » :
   `<span class="a-completer">[À COMPLÉTER : …]</span>`, ou `[TO COMPLETE: …]` en anglais.
6. **Garder les deux langues à jour.** Toute modification d'une page est reportée dans sa version anglaise ou française.

## Règles techniques

- HTML, CSS et JavaScript uniquement, sans framework ni installation.
- Compatible GitHub Pages : chemins relatifs (`css/style.css`, jamais `/css/style.css`).
- Le site doit aussi fonctionner en ouvrant `index.html` par double-clic, et rester lisible sans JavaScript.
- Responsive : vérifier à 320, 375, 768 et 1280 pixels de large.
- Accessible, niveau WCAG AA : contrastes, navigation au clavier, ordre des titres, description des images, langue de la page.
- Aucun service extérieur (police, statistiques, cookies) sans accord de Mathilde.

## Composants

- **Développer des composants propres** : un seul rôle, un nom explicite en français, un code lisible et commenté.
- **Réutiliser systématiquement** : dès qu'un élément sert plusieurs fois, il devient un composant. Avant d'en créer un, consulter la liste ci-dessous.
- **Prévoir une variante** (`.bouton--clair`) plutôt que de recréer un composant ou de copier son style.
- **Pas de style dans les pages** : ni attribut `style`, ni balise `<style>`. Tout est dans `css/style.css`.
- **Utiliser les réglages** définis en haut de `css/style.css` pour les couleurs, les polices et les espacements.
- **Garder la même structure HTML** pour un composant sur toutes les pages. L'en-tête et le pied de page sont recopiés dans chaque page : reporter toute modification dans les 12 pages.
- **Tenir cette liste à jour.**

| Composant | Classe | Variantes |
|---|---|---|
| Lien « Aller au contenu » | `.evitement` | |
| En-tête | `.entete` | |
| Menu | `.menu` | |
| Sélecteur de langue | `.langues` | |
| Ouverture de page | `.ouverture` | |
| Section | `.section` | `--pleine` |
| Titre de section | `.titre-section` | |
| Colonne de texte | `.texte` | |
| Texte d'introduction | `.chapeau` | |
| Bouton | `.bouton` | `--clair` (sur fond bordeaux) |
| Lien fléché | `.lien-fleche` | |
| Numéro de projet | `.numero` | |
| Liste et carte projet | `.liste-projets`, `.carte-projet` | |
| Fiche (libellé et valeur) | `.fiche` | |
| Image légendée | `.figure` | `--large` |
| Étapes | `.etapes` | |
| Texte à compléter | `.a-completer` | |
| Bandeau bordeaux | `.bandeau` | |
| Pied de page | `.pied` | |

## Organisation des fichiers

| Français | Anglais |
|---|---|
| `index.html` | `en/index.html` |
| `projet-1.html`, `projet-2.html`, `projet-3.html` | `en/project-1.html`, `en/project-2.html`, `en/project-3.html` |
| `a-propos.html` | `en/about.html` |
| `contact.html` | `en/contact.html` |

- `css/style.css` : apparence de tout le site.
- `js/main.js` : menu sur téléphone.
- `fonts/` : polices Newsreader et Instrument Sans, avec leurs licences.
- `images/` : visuels du site.
- `brouillons/` : documents de travail, jamais publiés.
