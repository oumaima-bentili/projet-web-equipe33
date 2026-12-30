# Projet web – Equipe 33

## Thème

**PFE Connect** : site de suivi des soutenances de projets de fin d'études à l'ESEN. Il présente le programme, les salles, les retards et la bibliothèque des projets. Réalisé en HTML5, CSS3 et JavaScript natifs, sans framework.

## Lien du site en ligne

À compléter après la publication : `https://nom-utilisateur.github.io/projet-web-equipe33/`

## Membres de l'équipe

| Nom et prénom | Rôle |
| --- | --- |
| Ben Tili Oumaima | Chef de projet (responsable), développeur JavaScript |
| Machraoui Ranim | Intégrateur HTML |
| Elaid Ines | Designer CSS |

## Répartition des tâches

- **Oumaima** : pages Accueil, À propos, Suivi, Détail soutenance et Planification ; fonctions `verifierNom`, `verifierEmail`, `verifierTelephone`, `afficherStatistiques`, `afficherAlertes`, `afficherDetailSoutenance`, `ajouterSoutenance`, `verifierDisponibiliteSalle`, `modifierSoutenance`, `changerStatut`
- **Ranim** : pages Soutenances (services), Galerie, Projets, Détail projet, Connexion et Inscription ; fonctions `verifierDate`, `verifierGenre`, `verifierInterets`, `verifierMessage`, `filtrerSoutenances`, `filtrerProjets`, `afficherDetailProjet`, `simulerConnexion`, `simulerInscription`
- **Ines** : feuille de style et responsive, pages Contact, Espace étudiant, Dépôt, Espace enseignant et Vérification ; fonctions `validerFormulaire`, `afficherDansTableau`, `viderFormulaire`, `supprimerLigne`, `afficherDashboardEtudiant`, `verifierPFE`, `previsualiserFichier`, `afficherRapports`, `validerRapport`, `demanderCorrection`

## Fonctionnalités JavaScript

- Vérification du formulaire Contact : `verifierNom`, `verifierEmail`, `verifierTelephone`, `verifierDate`, `verifierGenre`, `verifierInterets`, `verifierMessage`
- Gestion : `validerFormulaire`, `afficherDansTableau`, `viderFormulaire`, `supprimerLigne`
- Au choix : filtres combinés, fiches lues avec `?id=N`, connexion et inscription simulées, aperçu local des fichiers, validation de rapport, planification avec refus des conflits de salle et de jury

## Bonus réalisés

- Pages supplémentaires, dont `suivi.html`
- Animation d'entrée de la bannière (`@keyframes`)
- Effets au survol avec `transform`
- Compteurs de chiffres animés sur l'accueil

## Données fictives et limites

Toutes les données sont dans les tableaux au début de `js/script.js`. Il n'y a ni serveur, ni base de données, ni stockage dans le navigateur : changer de page ou recharger restaure les données de départ.

Seule ressource externe : les polices Poppins et Inter (Google Fonts). Sans connexion, le site utilise Arial. Les illustrations, les couvertures, la vidéo et les PDF ont été créés pour le projet.

## Instructions de démonstration

Ouvrir `index.html` dans un navigateur. Code commun aux comptes : `demo2027`.

| Rôle | E-mail | Page ouverte |
| --- | --- | --- |
| Étudiant | `etudiant@example.test` | `etudiant-dashboard.html` |
| Enseignant | `enseignant@example.test` | `enseignant-dashboard.html` |
| Administration | `admin@example.test` | `admin-planification.html` |

Pour montrer un conflit de jury : Planification > Ajouter, choisir un projet, 10:15 – 10:45, Salle B02, Jury 4. Le créneau est refusé car Amira Ben Salah siège déjà. De 10:30 à 11:00, il est accepté.

## Tests

Les scénarios T01 à T25 du dossier technique ont été exécutés dans Chrome, ainsi que la validation HTML, les liens, la console et les largeurs 1366, 768, 480 et 360 px. L'équipe doit refaire la recette, notamment sur un vrai téléphone et sur le site publié.
