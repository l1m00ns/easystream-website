# EasyStream, le site

Le site d'EasyStream, la régie de lives TikTok pour Windows : <https://l1m00ns.github.io/easystream-website/>

L'installateur se trouve dans les [versions publiées](https://github.com/l1m00ns/easystream-website/releases).

## Pages

| Adresse | Fichier |
| --- | --- |
| Accueil | `index.html` |
| Téléchargement | `download/index.html` |
| Conditions d'utilisation | `terms/index.html` |
| Politique de confidentialité | `privacy/index.html` |
| Page introuvable | `404.html` |

Le site est en HTML et CSS, sans étape de construction. `site.js` change la teinte de la page et copie l'empreinte de l'installateur. GitHub Pages publie la branche `main` telle quelle.

## Publier une nouvelle version de l'application

1. Crée une version `vX.Y.Z` dans les Releases et joins-y l'installateur.
2. Calcule son empreinte : `Get-FileHash .\EasyStream_X.Y.Z_x64-setup.exe`
3. Remplace le numéro de version, le lien, la taille et l'empreinte dans `index.html` et `download/index.html`.

Les captures montrent l'application avec un jeu et des spectateurs inventés pour la démonstration.

EasyStream n'est ni affilié à TikTok ou à ByteDance, ni approuvé par eux. La police Archivo est distribuée sous licence SIL OFL 1.1, voir `fonts/OFL.txt`.
