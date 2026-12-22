# Portfolio de Mathilde

Ce fichier contient les consignes à suivre pour travailler sur ce projet.
Il peut être visible publiquement sur GitHub : ne rien y écrire de personnel ou de confidentiel.

## Le projet

- **Propriétaire** : Mathilde, UX designer. Elle n'est pas développeuse.
- **Objectif** : trouver un emploi.
- **Public** : responsables design (lead, head of design). Ils regardent surtout la démarche, les choix et les apprentissages.
- **Langues** : français (à la racine) et anglais (dossier `en/`).
- **Ton** : sobre et précis. Phrases courtes, pas de superlatif.
- **Style** : très proche de poucedigital.com, à la demande de Mathilde (structure, police Inter, couleurs papier, encre et terracotta). Ne reprendre ni son logo, ni son dessin d'empreinte, ni ses textes, ni ses images.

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
- **Pas de style dans les pages** : ni attribut `style`, ni balise `<style>`. Tout est dans le dossier `css/`.
- **Aucune valeur en dur** : couleurs, tailles, espacements, épaisseurs, proportions et durées sont des variables, définies dans `css/fondations/tokens.css`. Réutiliser une variable existante avant d'en créer une. Seules exceptions :
  - les seuils d'écran dans `@media` (`48rem` et `60rem` uniquement) et les graisses dans `polices.css`, où le CSS n'accepte pas de variable ;
  - les valeurs neutres ou de fonctionnement : `0`, `100%`, `1fr`, `auto`, `none`, `order`, `z-index`, et la technique qui masque `.invisible`.
- **Garder la même structure HTML** pour un composant sur toutes les pages. L'en-tête et le pied de page sont recopiés dans chaque page : reporter toute modification dans les 12 pages.
- **Tenir cette liste à jour.**

### Atomic design

Le style est rangé par niveau, un fichier par composant :

1. **Fondations** (`css/fondations/`) : tokens (les variables), polices, bases.
2. **Atomes** (`css/atomes/`) : les plus petits éléments, comme un bouton.
3. **Molécules** (`css/molecules/`) : de petits groupes d'éléments, comme un menu.
4. **Organismes** (`css/organismes/`) : les grands blocs, comme l'en-tête.
5. **Gabarits** (`css/gabarits/`) : la structure des pages.

Les pages sont les fichiers HTML. Elles n'appellent que `css/style.css`, le sommaire qui charge tous les autres fichiers.

Un fichier contient tout son composant : variantes, survol, clavier et adaptations aux écrans. Quand un bloc ajuste un élément qu'il contient, la règle va dans le fichier du bloc.

**Pour ajouter un composant** : vérifier qu'il n'existe pas, choisir son niveau, créer son fichier, l'appeler dans `css/style.css`, puis compléter la liste ci-dessous.

| Niveau | Composant | Fichier | Classe | Variantes |
|---|---|---|---|---|
| Atome | Texte pour lecteurs d'écran | `atomes/invisible.css` | `.invisible` | |
| Atome | Lien « Aller au contenu » | `atomes/evitement.css` | `.evitement` | |
| Atome | Titre de section | `atomes/titre-section.css` | `.titre-section` | |
| Atome | Surtitre en capitales | `atomes/surtitre.css` | `.surtitre` | |
| Atome | Mot mis en valeur dans un grand titre | `atomes/accent-titre.css` | `.accent-titre` | |
| Atome | Ligne de disponibilité | `atomes/disponibilite.css` | `.disponibilite` | |
| Atome | Texte d'introduction | `atomes/chapeau.css` | `.chapeau` | |
| Atome | Numéro de projet | `atomes/numero.css` | `.numero` | |
| Atome | Bouton | `atomes/bouton.css` | `.bouton` | `--clair` (sur fond terracotta) |
| Atome | Lien fléché | `atomes/lien-fleche.css` | `.lien-fleche` | |
| Atome | Texte à compléter | `atomes/a-completer.css` | `.a-completer` | |
| Molécule | Menu (en-tête et pied de page) | `molecules/menu.css` | `.menu` | |
| Molécule | Sélecteur de langue | `molecules/langues.css` | `.langues` | |
| Molécule | Fiche (libellé et valeur) | `molecules/fiche.css` | `.fiche` | `--compacte` (carte projet), `--colonnes` (étude de cas) |
| Molécule | Image légendée | `molecules/figure.css` | `.figure` | |
| Molécule | Panneau de couleur | `molecules/panneau.css` | `.panneau` | `--bleu`, `--terracotta`, `--clair` |
| Molécule | Sommaire d'étude de cas | `molecules/sommaire.css` | `.sommaire` | |
| Molécule | Bouton et lien côte à côte | `molecules/actions.css` | `.actions` | |
| Molécule | Étapes | `molecules/etapes.css` | `.etapes` | |
| Organisme | En-tête | `organismes/entete.css` | `.entete` | `--repliable`, `--ouvert` (ajoutées par `js/main.js`) |
| Organisme | Liste et carte projet | `organismes/carte-projet.css` | `.liste-projets`, `.carte-projet` | |
| Organisme | Bandeau terracotta | `organismes/bandeau.css` | `.bandeau` | |
| Organisme | Pied de page | `organismes/pied.css` | `.pied` | |
| Gabarit | Marges sur les côtés | `gabarits/conteneur.css` | `.conteneur` | |
| Gabarit | Ouverture de page | `gabarits/ouverture.css` | `.ouverture` | `--panneau` |
| Gabarit | Section | `gabarits/section.css` | `.section` | `--pleine`, `--sombre` |
| Gabarit | Corps d'étude de cas | `gabarits/etude.css` | `.etude` | |
| Gabarit | Colonne de texte | `gabarits/texte.css` | `.texte` | |

## Organisation des fichiers

| Français | Anglais |
|---|---|
| `index.html` | `en/index.html` |
| `projet-1.html`, `projet-2.html`, `projet-3.html` | `en/project-1.html`, `en/project-2.html`, `en/project-3.html` |
| `a-propos.html` | `en/about.html` |
| `contact.html` | `en/contact.html` |

- `css/style.css` : sommaire du style. Les composants sont dans les sous-dossiers de `css/`.
- `js/main.js` : menu sur téléphone.
- `fonts/` : police Inter (droite et italique), avec sa licence.
- `images/` : visuels du site.
- `brouillons/` : documents de travail, jamais publiés.
