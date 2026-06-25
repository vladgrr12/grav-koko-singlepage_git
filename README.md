# KOKO Second Hand Ploiesti - GitHub Pages

Versiune statica exportata din `grav-koko-singlepage`, pregatita pentru GitHub Pages.

Nu contine Grav, PHP, vendor, cache, logs sau backend. Este doar HTML, CSS, JavaScript si imagini.

## Publicare pe GitHub Pages

1. Creeaza un repository nou pe GitHub.
2. Urca toate fisierele din acest folder in root-ul repository-ului.
3. Mergi la `Settings` -> `Pages`.
4. Alege `Deploy from a branch`.
5. Selecteaza branch-ul `main` si folderul `/root`.
6. Apasa `Save`.

Linkul va fi de forma:

```text
https://username.github.io/nume-repository/
```

## Ce s-a schimbat fata de Grav

- Linkurile catre tema Grav au fost transformate in linkuri relative catre `assets/`.
- Formularul nu mai trimite catre Grav Forms. In versiunea statica, submit-ul deschide WhatsApp cu mesajul completat.
- Hartile, telefonul si linkurile WhatsApp raman functionale.

## Structura

- `index.html` - pagina statica
- `assets/site.css` - stiluri
- `assets/site.js` - meniu, galerie, lightbox si formular WhatsApp
- `assets/*.jpg` - imaginile site-ului
- `.nojekyll` - servire directa pe GitHub Pages
