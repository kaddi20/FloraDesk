# FloraDesk

FloraDesk est une application web pour gérer le stock d'une pépinière et voir la météo de la ville de la pépinière. 
Lien du site : [https://flora-desk-ten.vercel.app/]
Lien du tableau de suivi : [https://kaddi-khadija.atlassian.net/jira/software/projects/FLORA/boards/36?filter=&groupBy=none]

* Description

La pépinière FloraDesk gère encore son stock sur papier, ce qui cause des erreurs de comptage et des ruptures de stock. J'ai créé cette application pour :

- afficher les plantes depuis un fichier "plants.json"
- ajouter, modifier et supprimer des plantes
- voir les chiffres importants du stock
- voir la météo selon la ville

* Fonctionnalités

- Tableau de bord avec 4 chiffres : le nombre de plantes, la quantité totale et la valeur du stock en DH
- Météo d'une ville (température, vent, pluie) avec un conseil d'arrosage
- Un loader pendant le chargement et un message d'erreur si la ville n'existe pas ou s'il n'y a pas internet
- Ajout d'une plante avec un formulaire
- Modification d'une plante existante
- Suppression avec un message de confirmation
- Vérification du formulaire avec des Regex (nom vide, prix négatif, quantité qui n'est pas un nombre...)
- Badge "Stock critique" quand la quantité est inférieure ou égale à 5
- Recherche par nom
- Filtre par catégorie
- Tri par nom, prix et quantité
- Message spécial quand il n'y a aucun résultat
- Site responsive (mobile, tablette, ordinateur)
- Sauvegarde dans le localStorage 

* Technologies utilisées

- HTML5
- Tailwind CSS
- JavaScript 
- API Open-Meteo
- Git et GitHub
- Jira


* Ce que j'ai appris:

- utiliser "fetch" avec "async/await"
- utiliser "map", "filter", "reduce", "find" et "sort"
- faire une validation de formulaire avec les Regex
- gérer les erreurs avec "try/catch"
- utiliser Git 

* Auteur:
[Kaddi Khadija] - YouCode - Décembre 2026