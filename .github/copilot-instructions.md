# Consignes pour les assistants IA

Site portfolio statique (HTML, CSS, JavaScript), publié avec GitHub Pages depuis la branche `main`.

## Liens : règle la plus importante

- Ne jamais retaper, raccourcir, reformater ou « corriger » une adresse existante (Google Drive, LinkedIn, GitHub, e-mail). Un seul caractère changé casse le lien.
- Pour déplacer un lien, déplacer la ligne entière sans la réécrire.
- Pour restaurer un lien supprimé, le copier depuis l'historique Git (`git log -p`), jamais de mémoire.
- Ne changer une adresse que si Jules fournit la nouvelle, et la copier telle quelle.
- Les adresses externes autorisées sont listées dans `.github/liens.txt`. Un contrôle automatique échoue si une page contient une autre adresse. Ne modifier cette liste que si Jules fournit une nouvelle adresse.
- Avant de valider, comparer les liens avec la version précédente (`git diff`) : aucun `href` ne doit avoir changé sans demande, et aucune adresse ne doit contenir d'espace.

## Modifications

- Modifier uniquement ce qui est demandé. Ne pas supprimer un projet, une image, un lien ou une section sans demande explicite.
- Le site est bilingue : tout texte modifié doit l'être en français et en anglais. Les textes se trouvent dans les pages HTML et dans `assets/js/script.js`, le seul script du site.
- Chaque page doit garder son attribut `<body data-page="…">` : le script s'en sert pour choisir les textes.
- Ne pas inventer d'information sur le parcours, les compétences ou les projets de Jules.
