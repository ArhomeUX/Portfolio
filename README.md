# Portfolio de Mathilde, UX designer

Un site en français et en anglais. Ce guide explique comment le voir, le modifier et le publier.

## Voir le site sur votre ordinateur

Double-cliquez sur `index.html` : le site s'ouvre dans votre navigateur. Après une modification, enregistrez le fichier puis rechargez la page (Cmd + R).

Pour voir la version téléphone, rétrécissez la fenêtre du navigateur.

## Modifier le site

Ouvrez le dossier dans VS Code. Chaque page a un fichier français et un fichier anglais :

| Page | Français | Anglais |
|---|---|---|
| Accueil | `index.html` | `en/index.html` |
| Études de cas | `projet-1.html` à `projet-3.html` | `en/project-1.html` à `en/project-3.html` |
| À propos | `a-propos.html` | `en/about.html` |
| Contact | `contact.html` | `en/contact.html` |

### Compléter un texte

Les textes à compléter sont surlignés en jaune sur le site. Pour tous les retrouver dans VS Code, faites Cmd + Maj + F et cherchez `À COMPLÉTER`, puis `TO COMPLETE`.

Remplacez tout le bloc, y compris `<span…>` et `</span>`, pour retirer le surlignage :

```html
Avant : <dd><span class="a-completer">[À COMPLÉTER : votre rôle]</span></dd>
Après : <dd>Votre texte</dd>
```

Le nom d'un projet apparaît à trois endroits par langue : sur l'accueil, en haut de sa page et dans la ligne `<title>` (le texte de l'onglet). Pensez aussi à la ligne `description`, utilisée par les moteurs de recherche.

### Ajouter une image

1. Placez l'image dans le dossier `images/`. Choisissez un nom sans espace ni accent, par exemple `projet-1-couverture.jpg`, et si possible un poids inférieur à 500 Ko.
2. Remplacez le cadre provisoire :

```html
Avant : <div class="figure__vide">…</div>
Après : <img src="images/projet-1-couverture.jpg" alt="Ce que montre l'image" width="1600" height="1200">
```

- `alt` décrit l'image aux personnes qui ne la voient pas.
- `width` et `height` sont les dimensions réelles de l'image, en pixels.
- Dans les pages anglaises, le chemin commence par `../` : `src="../images/projet-1-couverture.jpg"`.

### Changer une couleur ou un espacement

Toutes les valeurs du site se trouvent dans `css/fondations/tokens.css`, comme les variables dans Figma. Par exemple, modifiez `--bordeaux` pour changer la couleur d'accent partout.

### Ajouter votre email, votre LinkedIn et votre CV

Dans `contact.html`, un commentaire montre les liens à utiliser. Votre email sera visible par tout le monde.

Pour le CV, placez le PDF à côté de `index.html`, puis ajoutez dans `a-propos.html` :

```html
<a href="cv.pdf">Télécharger mon CV (PDF)</a>
```

Dans `en/about.html`, le chemin devient `../cv.pdf`.

## Avant de publier

- [ ] Il ne reste aucun texte `À COMPLÉTER` ni `TO COMPLETE`.
- [ ] Les versions française et anglaise disent la même chose.
- [ ] Chaque chiffre est exact et vous pouvez en citer la source.
- [ ] Rien n'est confidentiel : noms de clients, captures internes, visages, données.
- [ ] Chaque image a une description.
- [ ] Le CV ne contient ni adresse postale ni numéro de téléphone.
- [ ] La ligne `<meta name="robots" content="noindex">` est retirée des 12 pages. Tant qu'elle est là, le site n'apparaît pas dans Google.

## Publier avec GitHub Pages

GitHub Pages met gratuitement en ligne un site stocké sur GitHub. Avec un compte gratuit, **tous les fichiers publiés sont visibles par tout le monde**, même les anciennes versions. Un fichier confidentiel envoyé par erreur reste donc accessible après sa suppression.

### La première fois

1. Créez un compte sur [github.com](https://github.com).
2. Installez [GitHub Desktop](https://desktop.github.com) et connectez-vous.
3. Choisissez **File > Add Local Repository**, puis ce dossier. Acceptez la création du dépôt (l'espace qui contiendra votre projet).
4. Vérifiez la liste des fichiers, écrivez un court message, puis cliquez sur **Commit to main**.
5. Cliquez sur **Publish repository** et décochez **Keep this code private**.
6. Sur github.com, ouvrez votre dépôt, puis **Settings > Pages**.
7. Sous **Branch**, choisissez `main` et `/ (root)`, puis **Save**.

Après quelques minutes, l'adresse du site s'affiche sur cette même page.

N'envoyez pas le dossier par glisser-déposer sur github.com : le fichier `.gitignore`, qui écarte `brouillons/` et `.DS_Store`, ne serait pas pris en compte.

### Les fois suivantes

Dans GitHub Desktop : écrivez un message, cliquez sur **Commit to main**, puis sur **Push origin**. Le site se met à jour en quelques minutes.

## Polices

Newsreader et Instrument Sans sont gratuites, sous licence SIL Open Font License. Les licences sont dans `fonts/`.
