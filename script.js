"use strict";
/* ==========================================================================
   PFE Connect — script commun aux 16 pages
   Sections :
     1. Données fictives            6. Authentification simulée
     2. Outils partagés             7. Espace étudiant
     3. Formulaire Contact          8. Espace enseignant
     4. Pages publiques             9. Administration
     5. Simulation (accueil)       10. Menu, onglets et initialisation

   Règle impérative : aucune persistance. Toutes les modifications restent en
   mémoire ; changer de page ou recharger restaure les données de départ.
   ========================================================================== */

/* 1. DONNÉES FICTIVES ===================================================== */

const salles = [
  { id: 1, nom: "Salle A01" },
  { id: 2, nom: "Salle A02" },
  { id: 3, nom: "Salle B01" },
  { id: 4, nom: "Salle B02" }
];

const etudiants = [
  { id: 1, prenom: "Ahmed", nom: "Ben Ali", filiere: "Business Computing", matricule: "BC270101" },
  { id: 2, prenom: "Mariem", nom: "Trabelsi", filiere: "Business Computing", matricule: "BC270102" },
  { id: 3, prenom: "Youssef", nom: "Mansouri", filiere: "Business Computing", matricule: "BC270103" },
  { id: 4, prenom: "Inès", nom: "Gharbi", filiere: "Business Computing", matricule: "BC270104" },
  { id: 5, prenom: "Sami", nom: "Jaziri", filiere: "Business Computing", matricule: "BC270105" },
  { id: 6, prenom: "Nour", nom: "Khelifi", filiere: "Business Computing", matricule: "BC270106" },
  { id: 7, prenom: "Amine", nom: "Saidi", filiere: "Business Computing", matricule: "BC270107" },
  { id: 8, prenom: "Leïla", nom: "Masmoudi", filiere: "Business Computing", matricule: "BC270108" },
  { id: 9, prenom: "Omar", nom: "Hamdi", filiere: "Business Computing", matricule: "BC270109" },
  { id: 10, prenom: "Fatma", nom: "Zouari", filiere: "Business Computing", matricule: "BC270110" },
  { id: 11, prenom: "Bilel", nom: "Ferchichi", filiere: "Business Computing", matricule: "BC270111" },
  { id: 12, prenom: "Salma", nom: "Guesmi", filiere: "Business Computing", matricule: "BC270112" },
  { id: 13, prenom: "Rami", nom: "Chebbi", filiere: "Business Computing", matricule: "BC270113" },
  { id: 14, prenom: "Hela", nom: "Mabrouk", filiere: "Business Computing", matricule: "BC260104" },
  { id: 15, prenom: "Walid", nom: "Sassi", filiere: "Business Computing", matricule: "BC250107" }
];

const enseignants = [
  { id: 1, prenom: "Amira", nom: "Ben Salah", departement: "Informatique" },
  { id: 2, prenom: "Karim", nom: "Haddad", departement: "Informatique" },
  { id: 3, prenom: "Sonia", nom: "Kacem", departement: "Systèmes d’information" },
  { id: 4, prenom: "Hatem", nom: "Baccouche", departement: "Business Intelligence" },
  { id: 5, prenom: "Rim", nom: "Ayadi", departement: "Business Intelligence" },
  { id: 6, prenom: "Nabil", nom: "Cherif", departement: "Systèmes d’information" }
];

/* statut du rapport : "Validé", "En attente" ou "À corriger".
   publiable : seuls les projets à true apparaissent dans la bibliothèque. */
const projets = [
  {
    id: 1,
    etudiantId: 1,
    encadrantId: 2,
    annee: 2027,
    statut: "Validé",
    publiable: true,
    entreprise: "",
    titre: "Plateforme de gestion des stages",
    domaine: "Systèmes d’information",
    description: "Application web de gestion des offres, candidatures et affectations de stage.",
    objectifs: [
      "Centraliser les offres de stage",
      "Suivre l’état de chaque candidature",
      "Faciliter l’affectation des encadrants"
    ],
    technologies: ["PHP", "MySQL", "JavaScript"],
    motsCles: ["stage", "candidature", "workflow"]
  },
  {
    id: 2,
    etudiantId: 2,
    encadrantId: 4,
    annee: 2027,
    statut: "Validé",
    publiable: true,
    entreprise: "Société fictive Atlas Distribution",
    titre: "Tableau de bord de suivi commercial",
    domaine: "Business Intelligence",
    description: "Conception d’indicateurs et de visualisations pour suivre la performance commerciale.",
    objectifs: [
      "Définir les indicateurs de vente",
      "Nettoyer et structurer les données",
      "Construire des visualisations lisibles"
    ],
    technologies: ["Power BI", "SQL", "Excel"],
    motsCles: ["indicateurs", "ventes", "visualisation"]
  },
  {
    id: 3,
    etudiantId: 3,
    encadrantId: 6,
    annee: 2027,
    statut: "Validé",
    publiable: true,
    entreprise: "",
    titre: "Application de gestion des stocks",
    domaine: "Développement web",
    description: "Interface de gestion des produits, des entrées et des sorties de stock.",
    objectifs: [
      "Suivre les niveaux de stock",
      "Signaler les ruptures à venir",
      "Conserver l’historique des mouvements"
    ],
    technologies: ["Java", "Spring Boot", "MySQL"],
    motsCles: ["stock", "inventaire", "logistique"]
  },
  {
    id: 4,
    etudiantId: 4,
    encadrantId: 1,
    annee: 2027,
    statut: "Validé",
    publiable: true,
    entreprise: "",
    titre: "Portail de services universitaires",
    domaine: "Développement web",
    description: "Portail facilitant les démarches et l’accès aux services universitaires.",
    objectifs: [
      "Regrouper les démarches courantes",
      "Informer sur l’avancement des demandes",
      "Proposer une interface adaptée aux mobiles"
    ],
    technologies: ["HTML", "CSS", "JavaScript"],
    motsCles: ["portail", "université", "services"]
  },
  {
    id: 5,
    etudiantId: 5,
    encadrantId: 3,
    annee: 2027,
    statut: "Validé",
    publiable: true,
    entreprise: "",
    titre: "Système de réservation en ligne",
    domaine: "Développement web",
    description: "Solution de consultation et de réservation de ressources disponibles.",
    objectifs: ["Afficher les disponibilités", "Empêcher les doubles réservations", "Envoyer une confirmation claire"],
    technologies: ["Node.js", "React", "MongoDB"],
    motsCles: ["réservation", "calendrier", "ressources"]
  },
  {
    id: 6,
    etudiantId: 6,
    encadrantId: 5,
    annee: 2027,
    statut: "Validé",
    publiable: false,
    entreprise: "Société fictive Novatech RH",
    titre: "Analyse et visualisation des données RH",
    domaine: "Business Intelligence",
    description: "Tableau de bord pour explorer des données fictives de ressources humaines.",
    objectifs: ["Structurer les données RH", "Analyser l’absentéisme", "Présenter les résultats aux décideurs"],
    technologies: ["Python", "Power BI", "SQL"],
    motsCles: ["RH", "analyse", "décision"]
  },
  {
    id: 7,
    etudiantId: 7,
    encadrantId: 2,
    annee: 2027,
    statut: "Validé",
    publiable: true,
    entreprise: "",
    titre: "Plateforme de suivi des réclamations",
    domaine: "Systèmes d’information",
    description: "Application qui facilite le suivi et la qualification des demandes.",
    objectifs: [
      "Enregistrer chaque réclamation",
      "Affecter la demande au bon service",
      "Mesurer les délais de réponse"
    ],
    technologies: ["PHP", "Laravel", "MySQL"],
    motsCles: ["réclamation", "support", "qualité"]
  },
  {
    id: 8,
    etudiantId: 8,
    encadrantId: 4,
    annee: 2027,
    statut: "Validé",
    publiable: true,
    entreprise: "",
    titre: "Gestion numérique des événements",
    domaine: "Développement web",
    description: "Organisation des événements, inscriptions et suivi des participants.",
    objectifs: ["Créer et publier un événement", "Gérer les inscriptions", "Suivre la présence des participants"],
    technologies: ["JavaScript", "Firebase", "CSS"],
    motsCles: ["événement", "inscription", "participants"]
  },
  {
    id: 9,
    etudiantId: 9,
    encadrantId: 6,
    annee: 2027,
    statut: "Validé",
    publiable: true,
    entreprise: "",
    titre: "Outil de gestion des projets collaboratifs",
    domaine: "Systèmes d’information",
    description: "Un espace de suivi des tâches et des échéances pour les équipes.",
    objectifs: ["Répartir les tâches", "Visualiser les échéances", "Partager l’avancement avec l’équipe"],
    technologies: ["Angular", "Node.js", "PostgreSQL"],
    motsCles: ["collaboration", "tâches", "planning"]
  },
  {
    id: 10,
    etudiantId: 10,
    encadrantId: 3,
    annee: 2027,
    statut: "Validé",
    publiable: false,
    entreprise: "",
    titre: "Application de covoiturage étudiant",
    domaine: "Développement web",
    description: "Mise en relation des étudiants qui partagent les mêmes trajets vers le campus.",
    objectifs: ["Publier un trajet", "Trouver un covoitureur", "Réduire les frais de transport"],
    technologies: ["Flutter", "Firebase"],
    motsCles: ["mobilité", "covoiturage", "campus"]
  },
  {
    id: 11,
    etudiantId: 11,
    encadrantId: 5,
    annee: 2027,
    statut: "Validé",
    publiable: false,
    entreprise: "Société fictive Medina Market",
    titre: "Prévision des ventes d’un commerce de détail",
    domaine: "Business Intelligence",
    description: "Étude de séries de ventes fictives et comparaison de méthodes de prévision simples.",
    objectifs: ["Préparer les séries de ventes", "Comparer plusieurs méthodes", "Présenter les prévisions"],
    technologies: ["Python", "pandas", "Power BI"],
    motsCles: ["prévision", "ventes", "séries temporelles"]
  },
  {
    id: 12,
    etudiantId: 12,
    encadrantId: 2,
    annee: 2027,
    statut: "En attente",
    publiable: false,
    entreprise: "",
    titre: "Assistant d’orientation des nouveaux étudiants",
    domaine: "Systèmes d’information",
    description: "Assistant en ligne qui répond aux questions fréquentes des nouveaux inscrits.",
    objectifs: ["Recenser les questions fréquentes", "Guider vers le bon service", "Évaluer la qualité des réponses"],
    technologies: ["Python", "Flask", "JavaScript"],
    motsCles: ["orientation", "assistant", "FAQ"]
  },
  {
    id: 13,
    etudiantId: 13,
    encadrantId: 2,
    annee: 2027,
    statut: "À corriger",
    publiable: false,
    entreprise: "",
    titre: "Boutique en ligne pour artisans locaux",
    domaine: "Développement web",
    description: "Catalogue en ligne permettant à des artisans de présenter et de vendre leurs créations.",
    objectifs: ["Présenter les produits", "Gérer les commandes", "Simplifier la mise à jour du catalogue"],
    technologies: ["WordPress", "WooCommerce"],
    motsCles: ["artisanat", "e-commerce", "catalogue"]
  },
  {
    id: 14,
    etudiantId: 14,
    encadrantId: 1,
    annee: 2026,
    statut: "Validé",
    publiable: true,
    entreprise: "",
    titre: "Suivi de la consommation énergétique d’un campus",
    domaine: "Business Intelligence",
    description: "Collecte de relevés fictifs et mise en évidence des pics de consommation.",
    objectifs: ["Rassembler les relevés", "Repérer les pics de consommation", "Proposer des pistes d’économie"],
    technologies: ["Python", "Grafana", "SQL"],
    motsCles: ["énergie", "campus", "mesure"]
  },
  {
    id: 15,
    etudiantId: 15,
    encadrantId: 6,
    annee: 2025,
    statut: "Validé",
    publiable: true,
    entreprise: "",
    titre: "Gestion documentaire d’une bibliothèque",
    domaine: "Systèmes d’information",
    description: "Catalogue, prêts et retours d’ouvrages réunis dans une même application.",
    objectifs: ["Cataloguer les ouvrages", "Suivre les prêts et les retours", "Relancer les retards"],
    technologies: ["C#", ".NET", "SQL Server"],
    motsCles: ["bibliothèque", "prêt", "catalogue"]
  }
];
/* Chemins relatifs construits à partir de l'identifiant du projet. */
for (const projet of projets) {
  projet.couverture = "images/couvertures/projet-" + projet.id + ".svg";
  projet.rapport = "documents/rapports/rapport-pfe-" + projet.id + ".pdf";
}

/* Le jury 4 partage volontairement des enseignants avec les jurys 1, 2 et 3 :
   il sert à démontrer le refus d'un enseignant occupé sur deux créneaux. */
const jurys = [
  { id: 1, presidentId: 1, rapporteurId: 2, membreIds: [] },
  { id: 2, presidentId: 3, rapporteurId: 4, membreIds: [] },
  { id: 3, presidentId: 5, rapporteurId: 6, membreIds: [] },
  { id: 4, presidentId: 1, rapporteurId: 4, membreIds: [6] }
];

const initialSoutenances = [
  {
    id: 1,
    projetId: 1,
    juryId: 1,
    salleId: 1,
    date: "2027-06-15",
    debut: "09:00",
    fin: "09:30",
    statut: "Terminée",
    retard: 0,
    ancienneSalleId: null
  },
  {
    id: 2,
    projetId: 2,
    juryId: 2,
    salleId: 2,
    date: "2027-06-15",
    debut: "09:00",
    fin: "09:30",
    statut: "Terminée",
    retard: 0,
    ancienneSalleId: null
  },
  {
    id: 3,
    projetId: 3,
    juryId: 3,
    salleId: 3,
    date: "2027-06-15",
    debut: "09:00",
    fin: "09:30",
    statut: "Terminée",
    retard: 0,
    ancienneSalleId: null
  },
  {
    id: 4,
    projetId: 4,
    juryId: 1,
    salleId: 1,
    date: "2027-06-15",
    debut: "09:30",
    fin: "10:00",
    statut: "En cours",
    retard: 0,
    ancienneSalleId: null
  },
  {
    id: 5,
    projetId: 5,
    juryId: 2,
    salleId: 2,
    date: "2027-06-15",
    debut: "09:30",
    fin: "10:00",
    statut: "En cours",
    retard: 0,
    ancienneSalleId: null
  },
  {
    id: 6,
    projetId: 6,
    juryId: 3,
    salleId: 3,
    date: "2027-06-15",
    debut: "09:30",
    fin: "10:00",
    statut: "Programmée",
    retard: 15,
    ancienneSalleId: null
  },
  {
    id: 7,
    projetId: 7,
    juryId: 1,
    salleId: 1,
    date: "2027-06-15",
    debut: "10:00",
    fin: "10:30",
    statut: "Programmée",
    retard: 0,
    ancienneSalleId: null
  },
  {
    id: 8,
    projetId: 8,
    juryId: 2,
    salleId: 2,
    date: "2027-06-15",
    debut: "10:00",
    fin: "10:30",
    statut: "Programmée",
    retard: 0,
    ancienneSalleId: 4
  },
  {
    id: 9,
    projetId: 9,
    juryId: 3,
    salleId: 3,
    date: "2027-06-15",
    debut: "10:00",
    fin: "10:30",
    statut: "Programmée",
    retard: 0,
    ancienneSalleId: null
  }
];
let soutenances = initialSoutenances.map((s) => ({ ...s }));

/* Consignes pratiques affichées dans l'espace étudiant et la fiche.
   Les retards et changements de salle, eux, sont calculés (construireAlertes). */
const alertes = [
  {
    id: 1,
    soutenanceId: 8,
    type: "info",
    message: "Présentez-vous 15 minutes avant l’heure prévue avec votre support sur clé USB."
  }
];

/* Comptes de démonstration publics : ce ne sont pas de vrais mots de passe. */
const comptesDemo = [
  {
    role: "etudiant",
    email: "etudiant@example.test",
    codeDemo: "demo2027",
    acteurId: 8,
    page: "etudiant-dashboard.html"
  },
  {
    role: "enseignant",
    email: "enseignant@example.test",
    codeDemo: "demo2027",
    acteurId: 2,
    page: "enseignant-dashboard.html"
  },
  { role: "admin", email: "admin@example.test", codeDemo: "demo2027", acteurId: null, page: "admin-planification.html" }
];

/* Remarques déjà enregistrées sur certains rapports. */
const remarquesInitiales = {
  13: "Compléter la partie conception et ajouter les diagrammes de cas d’utilisation."
};

/* 2. OUTILS PARTAGÉS ====================================================== */

const $ = (id) => document.getElementById(id);

/* Crée un élément. textContent est utilisé partout : jamais de HTML saisi. */
function element(tag, classe, texte) {
  const node = document.createElement(tag);
  if (classe) node.className = classe;
  if (texte !== undefined) node.textContent = texte;
  return node;
}

function lienVers(href, texte, classe) {
  const lien = element("a", classe, texte);
  lien.href = href;
  return lien;
}

/* Écrit un texte seulement si l'élément existe sur la page courante. */
function ecrire(id, texte) {
  if ($(id)) $(id).textContent = texte;
}

const parId = (liste, id) => liste.find((objet) => objet.id === id);
const nomComplet = (personne) => (personne ? personne.prenom + " " + personne.nom : "Non indiqué");
const initiales = (personne) => personne.prenom[0] + personne.nom[0];
const salleNom = (id) => parId(salles, id)?.nom || "Salle non définie";
const enseignantNom = (id) => nomComplet(parId(enseignants, id));
const plural = (n, singulier, pluriel) => n + " " + (n > 1 ? pluriel : singulier);

/* Minuscules sans accents, pour une recherche tolérante. */
const normaliser = (valeur) =>
  String(valeur)
    .toLocaleLowerCase("fr")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();

/* Vrai si chaque mot de la recherche figure dans le texte. */
function contient(texte, recherche) {
  const cible = normaliser(texte);
  return normaliser(recherche)
    .split(/\s+/)
    .every((mot) => cible.includes(mot));
}

function dateFr(date) {
  const [annee, mois, jour] = date.split("-");
  return jour + "/" + mois + "/" + annee;
}

function ajouterMinutes(heure, minutes) {
  const [h, m] = heure.split(":").map(Number);
  const total = h * 60 + m + minutes;
  return String(Math.floor(total / 60) % 24).padStart(2, "0") + ":" + String(total % 60).padStart(2, "0");
}

/* Lit ?id=N ; renvoie null si le paramètre est absent ou n'est pas un entier. */
function lireIdUrl() {
  const valeur = new URLSearchParams(window.location.search).get("id");
  return valeur !== null && /^\d+$/.test(valeur) ? Number(valeur) : null;
}

/* Réunit une soutenance et les objets qui lui sont liés. */
function fiche(soutenance) {
  const projet = parId(projets, soutenance.projetId);
  return {
    s: soutenance,
    p: projet,
    e: parId(etudiants, projet.etudiantId),
    j: parId(jurys, soutenance.juryId)
  };
}

const membresJury = (jury) => [jury.presidentId, jury.rapporteurId, ...jury.membreIds];
const estActive = (s) => s.statut !== "Annulée" && s.statut !== "Reportée";
const statutAffiche = (s) => (s.statut === "Programmée" && s.retard > 0 ? "En retard" : s.statut);

/* Deux créneaux se chevauchent si débutA < finB et débutB < finA. */
const memeCreneau = (a, b) => a.date === b.date && a.debut < b.fin && b.debut < a.fin;

function badge(label) {
  const classes = {
    Terminée: "badge-finish",
    Validé: "badge-finish",
    "En cours": "badge-current",
    "En retard": "badge-delay",
    "À corriger": "badge-delay",
    Reportée: "badge-delay",
    Annulée: "badge-cancel"
  };
  return element("span", "badge " + (classes[label] || "badge-planned"), label);
}

function blocEtudiant(etudiant, detail) {
  const bloc = element("div", "student");
  const avatar = element("span", "avatar", initiales(etudiant));
  avatar.setAttribute("aria-hidden", "true");
  const infos = element("div");
  infos.append(element("strong", "", nomComplet(etudiant)), element("span", "secondary", detail || etudiant.filiere));
  bloc.append(avatar, infos);
  return bloc;
}

function blocProjet(projet) {
  const bloc = element("div");
  bloc.append(element("div", "project", projet.titre), element("span", "secondary", projet.domaine));
  return bloc;
}

function etatVide(titre, aide) {
  const bloc = element("div", "empty-state");
  bloc.append(element("strong", "", titre), element("span", "", aide));
  return bloc;
}

/* Ajoute une ligne « vide » qui occupe toute la largeur du tableau. */
function ligneVide(corps, colonnes, titre, aide) {
  const cellule = corps.insertRow().insertCell();
  cellule.colSpan = colonnes;
  cellule.append(etatVide(titre, aide));
}

/* Remplit une liste dl.details-grid à partir de paires [libellé, valeur]. */
function remplirDetails(conteneur, donnees) {
  conteneur.replaceChildren();
  for (const [label, valeur] of donnees) {
    const item = element("div");
    item.append(element("dt", "", label), element("dd", "", valeur));
    conteneur.append(item);
  }
}

function remplirListe(liste, textes) {
  liste.replaceChildren(...textes.map((texte) => element("li", "", texte)));
}

function remplirJury(liste, jury) {
  const roles = [
    ["Président(e)", jury.presidentId],
    ["Rapporteur", jury.rapporteurId]
  ];
  for (const id of jury.membreIds) roles.push(["Membre", id]);
  liste.replaceChildren();
  for (const [role, id] of roles) {
    const enseignant = parId(enseignants, id);
    const ligne = element("li");
    const avatar = element("span", "avatar", initiales(enseignant));
    avatar.setAttribute("aria-hidden", "true");
    const infos = element("div");
    infos.append(element("strong", "", nomComplet(enseignant)), element("span", "", role));
    ligne.append(avatar, infos);
    liste.append(ligne);
  }
}

function remplirSelect(select, options) {
  for (const [valeur, texte] of options) {
    const option = element("option", "", texte);
    option.value = String(valeur);
    select.append(option);
  }
}

let toastTimer;
function notifier(message) {
  if (!$("toast")) return;
  $("toast").textContent = message;
  $("toast").hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    $("toast").hidden = true;
  }, 3500);
}

/* Affiche une erreur sous un champ et pose la classe de validation.
   Renvoie true si le champ est valide : chaque vérification peut donc écrire
   « return afficherEtat(...) ». */
function afficherEtat(champ, idErreur, message) {
  const valide = message === "";
  document.getElementById(idErreur).textContent = message;
  champ.classList.toggle("champ-valide", valide);
  champ.classList.toggle("champ-invalide", !valide);
  if (champ.tagName !== "DIV") champ.setAttribute("aria-invalid", String(!valide));
  return valide;
}

/* La couleur est posée sur le champ, ou sur le groupe pour les boutons radio
   et les cases à cocher : input > label > groupe. */
const zonesEtat = (champ) => [champ, champ.parentElement.parentElement];

/* Retire couleurs et messages d'un formulaire. Chaque champ désigne son
   message d'erreur dans aria-describedby. */
function nettoyerEtats(formulaire) {
  for (const champ of formulaire.elements) {
    champ.removeAttribute("aria-invalid");
    for (const zone of zonesEtat(champ)) zone.classList.remove("champ-valide", "champ-invalide");
    for (const id of (champ.getAttribute("aria-describedby") || "").split(" ")) {
      if (id.startsWith("erreur")) document.getElementById(id).textContent = "";
    }
  }
}

/* Place le curseur sur la première erreur du formulaire. */
function allerPremiereErreur(formulaire) {
  for (const champ of formulaire.elements) {
    if (champ.tagName !== "FIELDSET" && zonesEtat(champ).some((zone) => zone.classList.contains("champ-invalide"))) {
      champ.focus();
      return;
    }
  }
}

function afficherMessage(id, message, succes = false) {
  $(id).textContent = message;
  $(id).classList.toggle("succes", succes);
}

const emailValide = (valeur) => /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[^\s@.]{2,}$/.test(valeur);

/* 3. FORMULAIRE CONTACT — ONZE FONCTIONS OBLIGATOIRES ====================== */

/* Nom et prénom : 3 lettres minimum, lettres uniquement (accents acceptés). */
function verifierNom() {
  const nom = document.getElementById("nom");
  const prenom = document.getElementById("prenom");
  const lettres = /^[A-Za-zÀ-ÖØ-öø-ÿ]+$/;

  function messagePour(valeur, libelle) {
    if (valeur === "") return "Le " + libelle + " est obligatoire.";
    if (!lettres.test(valeur)) return "Le " + libelle + " ne doit contenir que des lettres.";
    if (valeur.length < 3) return "Le " + libelle + " doit contenir au moins 3 lettres.";
    return "";
  }

  const nomOK = afficherEtat(nom, "erreurNom", messagePour(nom.value.trim(), "nom"));
  const prenomOK = afficherEtat(prenom, "erreurPrenom", messagePour(prenom.value.trim(), "prénom"));
  return nomOK && prenomOK;
}

/* E-mail : un @ puis un point dans le domaine. */
function verifierEmail() {
  const email = document.getElementById("email");
  const valeur = email.value.trim();
  let message = "";
  if (valeur === "") message = "L’adresse e-mail est obligatoire.";
  else if (!emailValide(valeur)) message = "Saisissez une adresse valide, par exemple nom@example.com.";
  return afficherEtat(email, "erreurEmail", message);
}

/* Téléphone : exactement 8 chiffres. */
function verifierTelephone() {
  const telephone = document.getElementById("telephone");
  const valeur = telephone.value.trim();
  let message = "";
  if (valeur === "") message = "Le numéro de téléphone est obligatoire.";
  else if (!/^[0-9]{8}$/.test(valeur)) message = "Le numéro doit contenir exactement 8 chiffres.";
  return afficherEtat(telephone, "erreurTelephone", message);
}

/* Date du jour locale au format AAAA-MM-JJ, comparable à un champ date. */
function dateDuJour() {
  const jour = new Date();
  return (
    jour.getFullYear() +
    "-" +
    String(jour.getMonth() + 1).padStart(2, "0") +
    "-" +
    String(jour.getDate()).padStart(2, "0")
  );
}

/* Date de naissance : renseignée et non future. */
function verifierDate() {
  const date = document.getElementById("dateNaissance");
  let message = "";
  if (date.value === "") message = "La date de naissance est obligatoire.";
  else if (date.value > dateDuJour()) message = "La date de naissance ne peut pas être dans le futur.";
  return afficherEtat(date, "erreurDate", message);
}

/* Genre : un bouton radio choisi, recherché avec une boucle for. */
function verifierGenre() {
  const choix = document.getElementsByName("genre");
  let coche = false;
  for (let i = 0; i < choix.length; i++) {
    if (choix[i].checked) coche = true;
  }
  return afficherEtat(document.getElementById("groupeGenre"), "erreurGenre", coche ? "" : "Choisissez une option.");
}

/* Intérêts : au moins une case cochée, recherchée avec une boucle for. */
function verifierInterets() {
  const choix = document.getElementsByName("interets");
  let nombre = 0;
  for (let i = 0; i < choix.length; i++) {
    if (choix[i].checked) nombre++;
  }
  return afficherEtat(
    document.getElementById("groupeInterets"),
    "erreurInterets",
    nombre > 0 ? "" : "Cochez au moins un centre d’intérêt."
  );
}

/* Message : de 10 à 300 caractères. */
function verifierMessage() {
  const champ = document.getElementById("message");
  const longueur = champ.value.trim().length;
  let message = "";
  if (longueur === 0) message = "Le message est obligatoire.";
  else if (longueur < 10) message = "Le message doit contenir au moins 10 caractères (" + longueur + " actuellement).";
  else if (longueur > 300) message = "Le message ne doit pas dépasser 300 caractères (" + longueur + " actuellement).";
  return afficherEtat(champ, "erreurMessage", message);
}

/* Les sept vérifications sont appelées avant d'évaluer le résultat :
   une chaîne de && s'arrêterait à la première erreur. */
function validerFormulaire(event) {
  event.preventDefault();
  const nomOK = verifierNom();
  const emailOK = verifierEmail();
  const telephoneOK = verifierTelephone();
  const dateOK = verifierDate();
  const genreOK = verifierGenre();
  const interetsOK = verifierInterets();
  const messageOK = verifierMessage();

  if (nomOK && emailOK && telephoneOK && dateOK && genreOK && interetsOK && messageOK) {
    afficherDansTableau();
    viderFormulaire();
    notifier("Demande ajoutée au tableau.");
  } else {
    allerPremiereErreur(document.getElementById("formContact"));
  }
}

/* Ajoute une ligne au tableau : une cellule par champ, puis Supprimer. */
function afficherDansTableau() {
  const genres = document.getElementsByName("genre");
  const interets = document.getElementsByName("interets");
  let genre = "";
  const interetsChoisis = [];
  for (let i = 0; i < genres.length; i++) {
    if (genres[i].checked) genre = genres[i].value;
  }
  for (let i = 0; i < interets.length; i++) {
    if (interets[i].checked) interetsChoisis.push(interets[i].value);
  }

  const valeurs = [
    document.getElementById("nom").value.trim(),
    document.getElementById("prenom").value.trim(),
    document.getElementById("email").value.trim(),
    document.getElementById("telephone").value.trim(),
    dateFr(document.getElementById("dateNaissance").value),
    genre,
    interetsChoisis.join(", "),
    document.getElementById("message").value.trim()
  ];

  const ligne = document.getElementById("tableResultats").insertRow(-1);
  for (let i = 0; i < valeurs.length; i++) {
    ligne.insertCell().textContent = valeurs[i];
  }
  const bouton = element("button", "btn btn-danger btn-petit", "Supprimer");
  bouton.type = "button";
  bouton.setAttribute("aria-label", "Supprimer la demande de " + valeurs[1] + " " + valeurs[0]);
  bouton.addEventListener("click", () => supprimerLigne(ligne));
  ligne.insertCell().append(bouton);
  actualiserCompteurDemandes();
}

/* Réinitialise les champs, les couleurs et les messages. */
function viderFormulaire() {
  const formulaire = document.getElementById("formContact");
  formulaire.reset();
  nettoyerEtats(formulaire);
  contactDejaSoumis = false;
  ecrire("compteurMessage", "0 / 300");
}

/* Supprime uniquement la ligne associée au bouton. */
function supprimerLigne(ligne) {
  ligne.remove();
  actualiserCompteurDemandes();
}

function actualiserCompteurDemandes() {
  const nombre = document.getElementById("tableResultats").rows.length;
  ecrire("nombreDemandes", plural(nombre, "demande", "demandes"));
  document.getElementById("aucuneDemande").hidden = nombre > 0;
}

/* Après une première soumission, les erreurs se corrigent pendant la saisie. */
let contactDejaSoumis = false;
function initialiserContact() {
  const formulaire = document.getElementById("formContact");
  if (!formulaire) return;
  const verifications = {
    nom: verifierNom,
    prenom: verifierNom,
    email: verifierEmail,
    telephone: verifierTelephone,
    dateNaissance: verifierDate,
    genre: verifierGenre,
    interets: verifierInterets,
    message: verifierMessage
  };
  formulaire.addEventListener("submit", (event) => {
    contactDejaSoumis = true;
    validerFormulaire(event);
  });
  formulaire.addEventListener("input", (event) => {
    if (event.target.name === "message") ecrire("compteurMessage", event.target.value.trim().length + " / 300");
    if (contactDejaSoumis) verifications[event.target.name]();
  });
  document.getElementById("effacerContact").addEventListener("click", viderFormulaire);
  actualiserCompteurDemandes();
}

/* 4. PAGES PUBLIQUES ====================================================== */

/* Compteurs dérivés du tableau soutenances ; les annulations sont exclues. */
function calculerStatistiques() {
  const liste = soutenances.filter((s) => s.statut !== "Annulée");
  const total = liste.length;
  const terminees = liste.filter((s) => s.statut === "Terminée").length;
  return {
    total,
    terminees,
    enCours: liste.filter((s) => s.statut === "En cours").length,
    enRetard: liste.filter((s) => statutAffiche(s) === "En retard").length,
    progression: total === 0 ? 0 : Math.round((terminees / total) * 100),
    salles: new Set(liste.map((s) => s.salleId)).size
  };
}

function afficherStatistiques() {
  const stats = calculerStatistiques();
  ecrire("total", stats.total);
  ecrire("inProgress", stats.enCours);
  ecrire("completed", stats.terminees);
  ecrire("delayed", stats.enRetard);

  /* Carte « Session du jour » : présente seulement sur l'accueil. */
  if (!$("progressBar")) return;
  ecrire("progressPercent", stats.progression + " %");
  $("progressFill").style.width = stats.progression + "%";
  $("progressBar").setAttribute("aria-valuenow", stats.progression);
  ecrire("progressText", stats.terminees + " sur " + stats.total + " soutenances terminées");
  ecrire("heroRooms", plural(stats.salles, "salle", "salles"));
  const statut =
    stats.total > 0 && stats.terminees === stats.total ? "Terminée" : stats.enCours > 0 ? "En cours" : "En attente";
  $("sessionStatus").replaceChildren(element("span", "dot"), document.createTextNode(" " + statut));
}

/* Bonus : compteurs animés à l'ouverture de l'accueil. La valeur exacte est
   déjà écrite ; l'animation se termine toujours sur elle. */
function animerCompteurs() {
  if (document.hidden || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const duree = 800;
  for (const id of ["total", "inProgress", "completed", "delayed"]) {
    const node = $(id);
    const cible = node.textContent;
    let depart = null;
    let dernier = cible;
    function etape(instant) {
      if (node.textContent !== dernier) return; /* valeur modifiée entre-temps */
      if (depart === null) depart = instant;
      const avancement = Math.min((instant - depart) / duree, 1);
      dernier = String(Math.round(Number(cible) * avancement));
      node.textContent = dernier;
      if (avancement < 1) requestAnimationFrame(etape);
    }
    requestAnimationFrame(etape);
  }
}

/* Retards, changements de salle, reports et annulations, dérivés des données. */
function construireAlertes(liste) {
  const resultat = [];
  for (const s of liste) {
    if (statutAffiche(s) === "En retard") {
      resultat.push({
        type: "delay",
        icon: "!",
        tag: "Retard signalé",
        titre: "Retard de " + s.retard + " minutes",
        message: "La soutenance prévue à " + s.debut + " en " + salleNom(s.salleId) + " est retardée."
      });
    }
    if (s.ancienneSalleId !== null && s.statut !== "Terminée" && estActive(s)) {
      resultat.push({
        type: "change",
        icon: "↔",
        tag: "Nouvelle salle",
        titre: "Changement de salle",
        message: "Soutenance de " + s.debut + " : " + salleNom(s.ancienneSalleId) + " → " + salleNom(s.salleId) + "."
      });
    }
    if (!estActive(s)) {
      resultat.push({
        type: "danger",
        icon: "×",
        tag: s.statut,
        titre: "Soutenance " + s.statut.toLowerCase(),
        message: "Le créneau de " + s.debut + " en " + salleNom(s.salleId) + " n’est plus assuré."
      });
    }
  }
  return resultat;
}

function consignesPour(soutenanceId) {
  return alertes
    .filter((a) => a.soutenanceId === soutenanceId)
    .map((a) => ({
      type: a.type,
      icon: "i",
      tag: "Consigne",
      titre: "À savoir avant la soutenance",
      message: a.message
    }));
}

function afficherAlertes(liste = construireAlertes(soutenances)) {
  if (!$("alertList")) return;
  ecrire("alertCount", plural(liste.length, "alerte", "alertes"));
  const zone = $("alertList");
  zone.replaceChildren();
  if (!liste.length) zone.append(element("p", "empty", "Aucune alerte pour le moment."));
  for (const alerte of liste) {
    const item = element("div", "alert-item " + alerte.type);
    const icone = element("span", "alert-icon", alerte.icon);
    icone.setAttribute("aria-hidden", "true");
    const contenu = element("div");
    contenu.append(
      element("h3", "", alerte.titre),
      element("p", "", alerte.message),
      element("span", "alert-tag", alerte.tag)
    );
    item.append(icone, contenu);
    zone.append(item);
  }
}

function etatSalle(id) {
  if (soutenances.some((s) => s.salleId === id && s.statut === "En cours")) return "occupied";
  if (soutenances.some((s) => s.salleId === id && s.statut === "Programmée")) return "reserved";
  return "free";
}

function afficherSalles() {
  if (!$("roomGrid")) return;
  const labels = { occupied: "En cours", reserved: "Réservée", free: "Disponible" };
  const legendes = { occupied: "occupée(s)", reserved: "réservée(s)", free: "disponible(s)" };
  const counts = { occupied: 0, reserved: 0, free: 0 };
  const grid = $("roomGrid");
  grid.replaceChildren();
  for (const salle of salles) {
    const etat = etatSalle(salle.id);
    counts[etat]++;
    const enCours = soutenances.filter((s) => s.salleId === salle.id && s.statut === "En cours").length;
    const prevues = soutenances.filter((s) => s.salleId === salle.id && s.statut === "Programmée").length;
    let texte = "Aucune soutenance à venir";
    if (enCours) texte = plural(enCours, "soutenance en cours", "soutenances en cours");
    else if (prevues) texte = plural(prevues, "soutenance à venir", "soutenances à venir");
    const room = element("div", "room");
    const head = element("div", "room-head");
    head.append(element("strong", "", salle.nom), element("span", "badge-salle " + etat, labels[etat]));
    room.append(head, element("p", "", texte));
    grid.append(room);
  }
  ecrire("roomCount", plural(salles.length, "salle", "salles"));
  $("roomSummary").replaceChildren();
  for (const etat of ["occupied", "reserved", "free"]) {
    const item = element("span", "legend-item");
    item.append(element("span", "dot dot-" + etat), document.createTextNode(counts[etat] + " " + legendes[etat]));
    $("roomSummary").append(item);
  }
}

/* Recherche, date, salle et statut combinés : commun à Programme et Suivi. */
function filtrerSoutenances() {
  const recherche = $("rechercheSoutenance").value;
  const date = $("filtreDate").value;
  const salle = $("filtreSalle").value;
  const statut = $("filtreStatut").value;
  const resultats = soutenances
    .map(fiche)
    .filter(
      ({ s, p, e }) =>
        contient([e.prenom, e.nom, p.titre, p.domaine, enseignantNom(p.encadrantId)].join(" "), recherche) &&
        (!date || s.date === date) &&
        (!salle || s.salleId === Number(salle)) &&
        (!statut || statutAffiche(s) === statut)
    )
    .sort((a, b) => (a.s.date + a.s.debut).localeCompare(b.s.date + b.s.debut) || a.s.salleId - b.s.salleId);

  ecrire("nombreResultats", plural(resultats.length, "soutenance trouvée", "soutenances trouvées"));
  ecrire("footerCount", "Affichage de " + resultats.length + " sur " + soutenances.length + " soutenances");
  if ($("programmeBody")) afficherProgramme(resultats);
  if ($("listeSuivi")) afficherSuivi(resultats);
  return resultats;
}

function celluleHoraire(cellule, s) {
  cellule.append(element("span", "time", s.debut + " – " + s.fin), element("span", "secondary", dateFr(s.date)));
}

function celluleSalle(cellule, s) {
  cellule.append(element("strong", "salle", salleNom(s.salleId)));
  if (s.ancienneSalleId !== null) cellule.append(element("span", "room-change", "↔ Ex-" + salleNom(s.ancienneSalleId)));
}

function celluleStatut(cellule, s) {
  cellule.append(badge(statutAffiche(s)));
  if (statutAffiche(s) === "En retard") {
    cellule.append(
      element("span", "secondary", "+" + s.retard + " min · " + ajouterMinutes(s.debut, s.retard) + " estimé")
    );
  }
}

function lienDetailSoutenance(s, e) {
  const lien = lienVers("soutenance-detail.html?id=" + s.id, "Détails →", "detail-link");
  lien.setAttribute("aria-label", "Détails de la soutenance de " + nomComplet(e));
  return lien;
}

function afficherProgramme(resultats) {
  const corps = $("programmeBody");
  corps.replaceChildren();
  if (!resultats.length) {
    ligneVide(
      corps,
      6,
      "Aucune soutenance trouvée",
      "Modifiez ou réinitialisez les filtres pour afficher les résultats."
    );
    return;
  }
  for (const { s, p, e } of resultats) {
    const ligne = corps.insertRow();
    celluleHoraire(ligne.insertCell(), s);
    ligne.insertCell().append(blocEtudiant(e));
    ligne.insertCell().append(blocProjet(p));
    celluleSalle(ligne.insertCell(), s);
    celluleStatut(ligne.insertCell(), s);
    ligne.insertCell().append(lienDetailSoutenance(s, e));
  }
}

function afficherSuivi(resultats) {
  const liste = $("listeSuivi");
  liste.replaceChildren();
  if (!resultats.length) {
    liste.append(
      etatVide("Aucune soutenance trouvée", "Modifiez ou réinitialisez les filtres pour afficher les résultats.")
    );
    return;
  }
  for (const { s, p, e } of resultats) {
    const carte = element("article", "suivi");
    const tete = element("div", "suivi-tete");
    tete.append(element("span", "suivi-heure", s.debut), badge(statutAffiche(s)));
    const infos = element("dl", "details-grid");
    remplirDetails(infos, [
      ["Heure estimée", ajouterMinutes(s.debut, s.retard) + " – " + ajouterMinutes(s.fin, s.retard)],
      ["Salle", salleNom(s.salleId)]
    ]);
    carte.append(tete, element("h3", "", p.titre), blocEtudiant(e, dateFr(s.date)), infos);
    if (statutAffiche(s) === "En retard") {
      carte.append(element("p", "suivi-imprevu", "Retard de " + s.retard + " min sur l’heure prévue."));
    }
    if (s.ancienneSalleId !== null) {
      carte.append(
        element(
          "p",
          "suivi-imprevu change",
          "Changement de salle : " + salleNom(s.ancienneSalleId) + " → " + salleNom(s.salleId) + "."
        )
      );
    }
    carte.append(lienDetailSoutenance(s, e));
    liste.append(carte);
  }
}

/* Fiche complète d'une soutenance, ou message si l'identifiant est inconnu. */
function afficherDetailSoutenance() {
  const soutenance = parId(soutenances, lireIdUrl());
  $("ficheAbsente").hidden = Boolean(soutenance);
  $("ficheSoutenance").hidden = !soutenance;
  if (!soutenance) {
    ecrire("titreFiche", "Soutenance introuvable");
    ecrire("sousTitreFiche", "Aucune soutenance ne correspond à cette adresse.");
    return;
  }
  const { s, p, e, j } = fiche(soutenance);
  document.title = "PFE Connect — Soutenance de " + nomComplet(e);
  ecrire("titreFiche", p.titre);
  ecrire("sousTitreFiche", "Soutenance de " + nomComplet(e) + " · " + e.filiere);
  $("statutFiche").replaceChildren(badge(statutAffiche(s)));
  $("couvertureFiche").src = p.couverture;
  $("couvertureFiche").alt = "Couverture du projet « " + p.titre + " »";
  ecrire("resumeFiche", p.description);
  $("lienProjet").hidden = !p.publiable;
  $("lienProjet").href = "projet-detail.html?id=" + p.id;
  $("projetPrive").hidden = p.publiable;

  const details = [
    ["Étudiant", nomComplet(e)],
    ["Filière", e.filiere],
    ["Encadrant", enseignantNom(p.encadrantId)],
    ["Date", dateFr(s.date)],
    ["Horaire prévu", s.debut + " – " + s.fin],
    ["Salle", salleNom(s.salleId)]
  ];
  if (statutAffiche(s) === "En retard")
    details.push(["Retard", s.retard + " min"], ["Début estimé", ajouterMinutes(s.debut, s.retard)]);
  if (s.ancienneSalleId !== null) details.push(["Ancienne salle", salleNom(s.ancienneSalleId)]);
  remplirDetails($("detailsFiche"), details);
  remplirJury($("juryFiche"), j);
  afficherAlertes([...construireAlertes([s]), ...consignesPour(s.id)]);

  /* Déroulement indicatif, calculé depuis l'heure estimée de début. */
  const etapes = [
    ["Présentation du projet", 0, 15],
    ["Questions du jury", 15, 25],
    ["Délibération", 25, 30]
  ];
  const liste = $("etapesFiche");
  liste.replaceChildren();
  for (const [titre, debut, fin] of etapes) {
    const etape = element("li", s.statut === "Terminée" ? "fait" : "");
    etape.append(
      element("strong", "", titre),
      document.createTextNode(
        ajouterMinutes(s.debut, s.retard + debut) + " – " + ajouterMinutes(s.debut, s.retard + fin)
      )
    );
    liste.append(etape);
  }
}

/* Bibliothèque : seuls les projets publiables sont proposés. */
function filtrerProjets() {
  const recherche = $("rechercheProjet").value;
  const domaine = $("filtreDomaine").value;
  const annee = $("filtreAnnee").value;
  const publies = projets.filter((p) => p.publiable);
  const resultats = publies.filter(
    (p) =>
      contient(
        [
          p.titre,
          p.description,
          p.domaine,
          nomComplet(parId(etudiants, p.etudiantId)),
          ...p.motsCles,
          ...p.technologies
        ].join(" "),
        recherche
      ) &&
      (!domaine || p.domaine === domaine) &&
      (!annee || p.annee === Number(annee))
  );

  ecrire("nombreProjets", plural(resultats.length, "projet affiché", "projets affichés") + " sur " + publies.length);
  const liste = $("listeProjets");
  liste.replaceChildren();
  if (!resultats.length) {
    liste.append(etatVide("Aucun projet trouvé", "Essayez un autre mot-clé ou un autre domaine."));
  }
  for (const p of resultats) {
    const carte = element("article", "projet-carte");
    const image = element("img");
    image.src = p.couverture;
    image.alt = "Couverture du projet « " + p.titre + " »";
    image.width = 640;
    image.height = 400;
    const corps = element("div", "projet-corps");
    const meta = element("div", "projet-meta");
    meta.append(element("span", "", p.domaine), element("span", "", p.annee));
    const lien = lienVers("projet-detail.html?id=" + p.id, "Voir le projet →", "detail-link");
    lien.setAttribute("aria-label", "Voir le projet " + p.titre);
    corps.append(
      meta,
      element("h3", "", p.titre),
      element("p", "", p.description),
      blocEtudiant(parId(etudiants, p.etudiantId)),
      lien
    );
    carte.append(image, corps);
    liste.append(carte);
  }
  return resultats;
}

/* Fiche publique ; un projet absent ou non publiable n'est jamais affiché. */
function afficherDetailProjet() {
  const trouve = parId(projets, lireIdUrl());
  const p = trouve && trouve.publiable ? trouve : null;
  $("ficheAbsente").hidden = Boolean(p);
  $("ficheProjet").hidden = !p;
  if (!p) {
    ecrire("titreFiche", "Projet indisponible");
    ecrire("sousTitreFiche", "Ce projet n’existe pas ou n’est pas publié.");
    return;
  }
  const e = parId(etudiants, p.etudiantId);
  const s = soutenances.find((item) => item.projetId === p.id);
  document.title = "PFE Connect — " + p.titre;
  ecrire("titreFiche", p.titre);
  ecrire("sousTitreFiche", "Projet de " + nomComplet(e) + " · " + p.annee);
  $("couvertureFiche").src = p.couverture;
  $("couvertureFiche").alt = "Couverture du projet « " + p.titre + " »";
  ecrire("descriptionProjet", p.description);
  remplirListe($("objectifsProjet"), p.objectifs);
  remplirListe($("technologiesProjet"), p.technologies);
  remplirListe($("motsClesProjet"), p.motsCles);
  remplirDetails($("detailsFiche"), [
    ["Étudiant", nomComplet(e)],
    ["Encadrant", enseignantNom(p.encadrantId)],
    ["Filière", e.filiere],
    ["Domaine", p.domaine],
    ["Année", String(p.annee)],
    ["Entreprise", p.entreprise || "Projet interne"]
  ]);
  $("lienRapport").href = p.rapport;
  $("telechargerRapport").href = p.rapport;
  $("blocSoutenance").hidden = !s;
  if (s) {
    ecrire("texteSoutenance", "Le " + dateFr(s.date) + " à " + s.debut + ", " + salleNom(s.salleId) + ".");
    $("statutSoutenance").replaceChildren(badge(statutAffiche(s)));
    $("lienSoutenance").href = "soutenance-detail.html?id=" + s.id;
  }
}

/* 5. SIMULATION DE L'ACCUEIL ============================================== */

function actualiser(marquer = false) {
  afficherStatistiques();
  afficherAlertes();
  afficherSalles();
  if (marquer) {
    ecrire(
      "lastUpdate",
      "Actualisé à " + new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit", second: "2-digit" })
    );
  }
}

function simuler() {
  const scenario = $("scenarioSelect").value;
  let s;
  let message;
  if (scenario === "finish") {
    s = soutenances.find((item) => item.statut === "En cours");
    if (s) {
      s.statut = "Terminée";
      message = "Soutenance clôturée. Le taux d’avancement a été recalculé.";
    } else message = "Aucune soutenance en cours à terminer.";
  } else if (scenario === "delay") {
    s = soutenances.find((item) => item.statut === "Programmée");
    if (s) {
      s.retard += 15;
      message = "15 minutes de retard ajoutées. Les alertes sont actualisées.";
    } else message = "Aucune soutenance programmée.";
  } else if (scenario === "move") {
    let cible;
    for (const candidate of soutenances.filter((item) => item.statut === "Programmée")) {
      cible = salles.find(
        (r) => r.id !== candidate.salleId && !verifierDisponibiliteSalle({ ...candidate, salleId: r.id }, candidate.id)
      );
      if (cible) {
        s = candidate;
        break;
      }
    }
    if (s) {
      s.ancienneSalleId = s.salleId;
      s.salleId = cible.id;
      message = "Salle modifiée sans conflit de créneau.";
    } else message = "Aucun changement de salle possible.";
  } else if (scenario === "start") {
    s = soutenances.find((item) => item.statut === "Programmée" && !occupationEnCours(item));
    if (s) {
      s.statut = "En cours";
      message = "Soutenance démarrée. État de la salle actualisé.";
    } else message = "Aucune soutenance ne peut démarrer : salle ou jury occupé.";
  }
  actualiser(true);
  ecrire("simulationFeedback", message);
  notifier(message);
}

function initialiserAccueil() {
  $("openSimulation").addEventListener("click", () => {
    ecrire("simulationFeedback", "");
    $("simulationDialog").showModal();
  });
  $("applyButton").addEventListener("click", simuler);
  $("resetButton").addEventListener("click", () => {
    soutenances = initialSoutenances.map((s) => ({ ...s }));
    actualiser();
    ecrire("lastUpdate", "État initial de la session");
    ecrire("simulationFeedback", "Les données initiales ont été restaurées.");
    notifier("Données initiales restaurées.");
  });
  $("refreshButton").addEventListener("click", () => {
    actualiser(true);
    notifier("Les indicateurs sont à jour.");
  });
  actualiser();
  animerCompteurs();
}

/* 6. AUTHENTIFICATION SIMULÉE ============================================= */

/* Compare la saisie aux comptes fictifs puis redirige : ni session, ni stockage. */
function simulerConnexion(event) {
  event.preventDefault();
  const role = $("roleConnexion");
  const email = $("emailConnexion");
  const code = $("codeConnexion");
  afficherMessage("messageConnexion", "");
  const adresse = email.value.trim().toLowerCase();
  const roleOK = afficherEtat(role, "erreurRole", role.value ? "" : "Choisissez votre rôle.");
  const emailOK = afficherEtat(
    email,
    "erreurEmailConnexion",
    emailValide(adresse) ? "" : "Saisissez une adresse e-mail valide."
  );
  const codeOK = afficherEtat(code, "erreurCode", code.value ? "" : "Saisissez le code de démonstration.");
  if (!roleOK || !emailOK || !codeOK) {
    allerPremiereErreur($("formConnexion"));
    return;
  }
  const compte = comptesDemo.find((c) => c.role === role.value && c.email === adresse && c.codeDemo === code.value);
  if (!compte) {
    nettoyerEtats($("formConnexion"));
    afficherMessage(
      "messageConnexion",
      "Aucun compte de démonstration ne correspond à ce rôle, cet e-mail et ce code. Utilisez l’un des comptes proposés sur cette page."
    );
    return;
  }
  window.location.href = compte.page;
}

function initialiserConnexion() {
  function remplirCompte(role) {
    const compte = comptesDemo.find((c) => c.role === role);
    if (!compte) return;
    nettoyerEtats($("formConnexion"));
    afficherMessage("messageConnexion", "");
    $("roleConnexion").value = compte.role;
    $("emailConnexion").value = compte.email;
    $("codeConnexion").value = compte.codeDemo;
  }
  $("formConnexion").addEventListener("submit", simulerConnexion);
  for (const bouton of document.getElementsByName("boutonCompte")) {
    bouton.addEventListener("click", () => {
      remplirCompte(bouton.dataset.compte);
      $("boutonConnexion").focus();
    });
  }
  /* L'accueil peut préselectionner un rôle : connexion.html?role=etudiant */
  const role = new URLSearchParams(window.location.search).get("role");
  if (comptesDemo.some((c) => c.role === role)) $("roleConnexion").value = role;
}

const roleInscription = () => (document.getElementById("roleEtudiant").checked ? "etudiant" : "enseignant");

/* Affiche les champs du rôle choisi et désactive les autres. */
function adapterInscription() {
  const etudiant = roleInscription() === "etudiant";
  $("champsEtudiant").hidden = !etudiant;
  $("champsEnseignant").hidden = etudiant;
  $("filiere").disabled = !etudiant;
  $("departement").disabled = etudiant;
  $("specialite").disabled = etudiant;
}

function simulerInscription(event) {
  event.preventDefault();
  const valeur = (id) => $(id).value.trim();
  const nomValide = (texte) => /^[A-Za-zÀ-ÖØ-öø-ÿ]+([ '’-][A-Za-zÀ-ÖØ-öø-ÿ]+)*$/.test(texte) && texte.length >= 2;
  const etudiant = roleInscription() === "etudiant";
  afficherMessage("messageInscription", "");

  const resultats = [
    afficherEtat(
      $("nomInscription"),
      "erreurNomInscription",
      nomValide(valeur("nomInscription")) ? "" : "Saisissez un nom valide (2 lettres minimum)."
    ),
    afficherEtat(
      $("prenomInscription"),
      "erreurPrenomInscription",
      nomValide(valeur("prenomInscription")) ? "" : "Saisissez un prénom valide (2 lettres minimum)."
    ),
    afficherEtat(
      $("emailInscription"),
      "erreurEmailInscription",
      emailValide(valeur("emailInscription")) ? "" : "Saisissez une adresse e-mail valide."
    ),
    afficherEtat(
      $("telInscription"),
      "erreurTelInscription",
      /^\d{8}$/.test(valeur("telInscription")) ? "" : "Le numéro doit contenir exactement 8 chiffres."
    ),
    afficherEtat(
      $("matricule"),
      "erreurMatricule",
      /^[A-Za-z0-9]{6,12}$/.test(valeur("matricule")) ? "" : "Le matricule contient de 6 à 12 lettres ou chiffres."
    ),
    afficherEtat(
      $("codeInscription"),
      "erreurCodeInscription",
      $("codeInscription").value.length >= 8 ? "" : "Choisissez un mot de passe fictif d’au moins 8 caractères."
    ),
    afficherEtat(
      $("confirmationCode"),
      "erreurConfirmation",
      $("confirmationCode").value === ""
        ? "Confirmez le mot de passe fictif."
        : $("confirmationCode").value === $("codeInscription").value
          ? ""
          : "Les deux mots de passe sont différents."
    )
  ];
  if (etudiant) {
    resultats.push(afficherEtat($("filiere"), "erreurFiliere", valeur("filiere") ? "" : "Choisissez votre filière."));
  } else {
    resultats.push(
      afficherEtat($("departement"), "erreurDepartement", valeur("departement") ? "" : "Choisissez votre département."),
      afficherEtat($("specialite"), "erreurSpecialite", valeur("specialite") ? "" : "Indiquez votre spécialité.")
    );
  }
  if (resultats.includes(false)) {
    allerPremiereErreur($("formInscription"));
    return;
  }

  const nom = valeur("prenomInscription") + " " + valeur("nomInscription");
  ecrire(
    "texteConfirmation",
    nom +
      ", votre inscription en tant qu’" +
      (etudiant ? "étudiant(e)" : "enseignant(e)") +
      " a été simulée. Aucun compte n’a été créé : pour visiter un espace, utilisez un compte de démonstration."
  );
  $("formInscription").reset();
  nettoyerEtats($("formInscription"));
  adapterInscription();
  $("formInscription").hidden = true;
  $("confirmationInscription").hidden = false;
  $("confirmationInscription").focus();
}

function initialiserInscription() {
  $("formInscription").addEventListener("submit", simulerInscription);
  for (const radio of document.getElementsByName("roleInscription")) {
    radio.addEventListener("change", () => {
      nettoyerEtats($("formInscription"));
      adapterInscription();
    });
  }
  $("nouvelleInscription").addEventListener("click", () => {
    $("confirmationInscription").hidden = true;
    $("formInscription").hidden = false;
    $("nomInscription").focus();
  });
  adapterInscription();
}

/* 7. ESPACE ÉTUDIANT ====================================================== */

const acteurDemo = (role) => comptesDemo.find((c) => c.role === role).acteurId;

function afficherDashboardEtudiant() {
  const e = parId(etudiants, acteurDemo("etudiant"));
  const p = projets.find((projet) => projet.etudiantId === e.id);
  const s = soutenances.find((item) => item.projetId === p.id);
  ecrire("initialesEtudiant", initiales(e));
  ecrire("nomEtudiant", nomComplet(e));
  ecrire("salutation", "Bonjour " + e.prenom);
  remplirDetails($("identiteEtudiant"), [
    ["Filière", e.filiere],
    ["Matricule", e.matricule],
    ["Encadrant", enseignantNom(p.encadrantId)],
    ["Année", String(p.annee)]
  ]);
  $("couvertureEtudiant").src = p.couverture;
  $("couvertureEtudiant").alt = "Couverture du projet « " + p.titre + " »";
  $("statutRapport").replaceChildren(badge(p.statut));
  ecrire("titreEtudiant", p.titre);
  ecrire("descriptionEtudiant", p.description);
  $("lienModifier").href = "etudiant-pfe.html?id=" + p.id;
  $("lienFichePublique").href = "projet-detail.html?id=" + p.id;
  $("lienFichePublique").hidden = !p.publiable;

  const [annee, mois, jour] = s.date.split("-").map(Number);
  ecrire("jourSoutenance", jour);
  ecrire(
    "moisSoutenance",
    new Date(annee, mois - 1, jour).toLocaleDateString("fr-FR", { month: "long", year: "numeric" })
  );
  ecrire("heureSoutenance", s.debut + " – " + s.fin);
  ecrire("salleSoutenance", salleNom(s.salleId));
  $("statutSoutenanceEtudiant").replaceChildren(badge(statutAffiche(s)));
  remplirJury($("juryEtudiant"), parId(jurys, s.juryId));
  $("lienSoutenanceEtudiant").href = "soutenance-detail.html?id=" + s.id;
  afficherAlertes([...construireAlertes([s]), ...consignesPour(s.id)]);
}

/* Contraintes des fichiers acceptés (règle RM02). */
const reglesFichiers = {
  imagePfe: {
    extensions: ["jpg", "jpeg", "png"],
    types: ["image/jpeg", "image/png"],
    tailleMo: 2,
    libelle: "une image JPG ou PNG",
    erreur: "erreurImage",
    apercu: "apercuImage"
  },
  rapportPfe: {
    extensions: ["pdf"],
    types: ["application/pdf"],
    tailleMo: 20,
    libelle: "un fichier PDF",
    erreur: "erreurRapport",
    apercu: "apercuRapport"
  }
};
const urlsApercu = {};
let projetModifie = null;

/* Renvoie un message d'erreur, ou "" si le fichier est accepté. */
function controlerFichier(id) {
  const regle = reglesFichiers[id];
  const fichier = $(id).files[0];
  if (!fichier) return projetModifie ? "" : "Sélectionnez " + regle.libelle + ".";
  const extension = fichier.name.split(".").pop().toLowerCase();
  if (!regle.extensions.includes(extension) || (fichier.type && !regle.types.includes(fichier.type))) {
    return "Format refusé : choisissez " + regle.libelle + ".";
  }
  if (fichier.size === 0) return "Ce fichier est vide.";
  if (fichier.size > regle.tailleMo * 1024 * 1024)
    return "Fichier trop volumineux : " + regle.tailleMo + " Mo maximum.";
  return "";
}

const tailleLisible = (octets) =>
  octets >= 1024 * 1024
    ? (octets / 1024 / 1024).toFixed(1).replace(".", ",") + " Mo"
    : Math.max(1, Math.round(octets / 1024)) + " Ko";

/* Aperçu local avec une URL temporaire ; la précédente est libérée. */
function previsualiserFichier(id) {
  const regle = reglesFichiers[id];
  const zone = $(regle.apercu);
  const fichier = $(id).files[0];
  if (urlsApercu[id]) {
    URL.revokeObjectURL(urlsApercu[id]);
    delete urlsApercu[id];
  }
  const valide = afficherEtat($(id), regle.erreur, controlerFichier(id));
  zone.replaceChildren();
  if (!valide || !fichier) {
    afficherApercuInitial(id);
    return;
  }
  urlsApercu[id] = URL.createObjectURL(fichier);
  const nom = element("span");
  nom.append(element("strong", "", fichier.name), document.createTextNode(" · " + tailleLisible(fichier.size)));
  if (id === "imagePfe") {
    const image = element("img");
    image.src = urlsApercu[id];
    image.alt = "Aperçu de la couverture choisie";
    zone.append(image, nom);
  } else {
    const cadre = element("iframe");
    cadre.src = urlsApercu[id];
    cadre.title = "Aperçu du rapport PDF";
    const lien = lienVers(urlsApercu[id], "Ouvrir le PDF dans un nouvel onglet", "lien");
    lien.target = "_blank";
    lien.rel = "noopener";
    zone.append(cadre, nom, lien);
  }
}

function afficherApercuInitial(id) {
  const zone = $(reglesFichiers[id].apercu);
  zone.replaceChildren();
  if (!projetModifie) {
    zone.append(element("span", "", "L’aperçu s’affichera ici."));
  } else if (id === "imagePfe") {
    const image = element("img");
    image.src = projetModifie.couverture;
    image.alt = "Couverture actuelle du projet";
    zone.append(image, element("span", "", "Couverture actuelle, conservée si vous n’en choisissez pas d’autre."));
  } else {
    const lien = lienVers(projetModifie.rapport, "Ouvrir le rapport actuel (PDF)", "lien");
    lien.target = "_blank";
    lien.rel = "noopener";
    zone.append(lien, element("span", "", "Ce rapport est conservé si vous n’en choisissez pas d’autre."));
  }
}

/* Contrôle le dossier (règles RM01 et RM02) puis affiche le résumé local. */
function verifierPFE(event) {
  event.preventDefault();
  const texte = (id) => $(id).value.trim();
  $("resumePfe").hidden = true;
  const resultats = [
    afficherEtat($("titrePfe"), "erreurTitre", texte("titrePfe") ? "" : "Le titre est obligatoire."),
    afficherEtat(
      $("descriptionPfe"),
      "erreurDescription",
      texte("descriptionPfe") ? "" : "La description est obligatoire."
    ),
    afficherEtat($("motsClesPfe"), "erreurMotsCles", texte("motsClesPfe") ? "" : "Indiquez au moins un mot-clé."),
    afficherEtat($("domainePfe"), "erreurDomaine", texte("domainePfe") ? "" : "Choisissez un domaine."),
    afficherEtat($("encadrantPfe"), "erreurEncadrant", texte("encadrantPfe") ? "" : "Choisissez votre encadrant."),
    afficherEtat($("imagePfe"), "erreurImage", controlerFichier("imagePfe")),
    afficherEtat($("rapportPfe"), "erreurRapport", controlerFichier("rapportPfe")),
    afficherEtat(
      $("confirmationPfe"),
      "erreurConfirmationPfe",
      $("confirmationPfe").checked ? "" : "Confirmez l’exactitude des informations."
    )
  ];
  if (resultats.includes(false)) {
    allerPremiereErreur($("formPfe"));
    return;
  }
  const nomFichier = (id) => ($(id).files[0] ? $(id).files[0].name : "Fichier actuel conservé");
  remplirDetails($("detailsResume"), [
    ["Titre", texte("titrePfe")],
    ["Domaine", texte("domainePfe")],
    ["Encadrant", enseignantNom(Number(texte("encadrantPfe")))],
    ["Entreprise", texte("entreprisePfe") || "Non indiquée"],
    ["Mots-clés", texte("motsClesPfe")],
    ["Statut simulé", "En attente de vérification"],
    ["Couverture", nomFichier("imagePfe")],
    ["Rapport", nomFichier("rapportPfe")]
  ]);
  ecrire("descriptionResume", texte("descriptionPfe"));
  $("resumePfe").hidden = false;
  $("resumePfe").focus();
  notifier("Dossier vérifié : le résumé est affiché.");
}

function initialiserDepot() {
  const id = lireIdUrl();
  const etudiant = parId(etudiants, acteurDemo("etudiant"));
  remplirSelect(
    $("encadrantPfe"),
    enseignants.map((en) => [en.id, nomComplet(en) + " — " + en.departement])
  );

  /* Seul le projet de l'étudiant de démonstration peut être modifié. */
  if (new URLSearchParams(window.location.search).has("id")) {
    projetModifie = projets.find((p) => p.id === id && p.etudiantId === etudiant.id) || null;
    if (!projetModifie)
      afficherMessage(
        "messageDepot",
        "Ce dossier n’existe pas ou n’appartient pas à l’étudiant de démonstration. Vous pouvez saisir un nouveau dépôt."
      );
  }
  if (projetModifie) {
    ecrire("titreDepot", "Modifier mon dossier PFE");
    ecrire("boutonDepot", "Vérifier les modifications");
    $("titrePfe").value = projetModifie.titre;
    $("descriptionPfe").value = projetModifie.description;
    $("motsClesPfe").value = projetModifie.motsCles.join(", ");
    $("domainePfe").value = projetModifie.domaine;
    $("encadrantPfe").value = String(projetModifie.encadrantId);
    $("entreprisePfe").value = projetModifie.entreprise;
    $("noteValidation").hidden = projetModifie.statut !== "Validé";
  }
  for (const champ of Object.keys(reglesFichiers)) {
    afficherApercuInitial(champ);
    $(champ).addEventListener("change", () => previsualiserFichier(champ));
  }
  $("formPfe").addEventListener("submit", verifierPFE);
}

/* 8. ESPACE ENSEIGNANT ==================================================== */

/* Rapports, étudiants et jurys de l'enseignant fictif de référence. */
function afficherRapports() {
  const enseignant = parId(enseignants, acteurDemo("enseignant"));
  const suivis = projets.filter((p) => p.encadrantId === enseignant.id);
  const participations = soutenances
    .map(fiche)
    .filter(({ j }) => membresJury(j).includes(enseignant.id))
    .sort((a, b) => (a.s.date + a.s.debut).localeCompare(b.s.date + b.s.debut));

  ecrire("initialesEnseignant", initiales(enseignant));
  ecrire("nomEnseignant", nomComplet(enseignant));
  ecrire("departementEnseignant", "Département " + enseignant.departement);
  ecrire("kpiRapports", suivis.length);
  ecrire("kpiAttente", suivis.filter((p) => p.statut === "En attente").length);
  ecrire("kpiValides", suivis.filter((p) => p.statut === "Validé").length);
  ecrire("kpiCorrections", suivis.filter((p) => p.statut === "À corriger").length);

  for (const p of suivis) {
    const e = parId(etudiants, p.etudiantId);
    const s = soutenances.find((item) => item.projetId === p.id);
    const rapport = $("corpsRapports").insertRow();
    rapport.insertCell().append(blocEtudiant(e));
    rapport.insertCell().append(blocProjet(p));
    rapport.insertCell().append(badge(p.statut));
    const lien = lienVers(
      "enseignant-pfe.html?id=" + p.id,
      p.statut === "En attente" ? "Vérifier →" : "Consulter →",
      "detail-link"
    );
    lien.setAttribute("aria-label", "Ouvrir le rapport de " + nomComplet(e));
    rapport.insertCell().append(lien);

    const ligne = $("corpsEtudiants").insertRow();
    ligne.insertCell().append(blocEtudiant(e));
    ligne.insertCell().textContent = e.matricule;
    ligne.insertCell().append(element("div", "project", p.titre));
    ligne.insertCell().textContent = s
      ? dateFr(s.date) + " · " + s.debut + " · " + salleNom(s.salleId)
      : "Non planifiée";
  }

  for (const { s, p, e, j } of participations) {
    const ligne = $("corpsJurys").insertRow();
    const role =
      j.presidentId === enseignant.id ? "Président" : j.rapporteurId === enseignant.id ? "Rapporteur" : "Membre";
    celluleHoraire(ligne.insertCell(), s);
    ligne.insertCell().append(blocEtudiant(e));
    ligne.insertCell().append(element("div", "project", p.titre));
    ligne.insertCell().textContent = role;
    celluleSalle(ligne.insertCell(), s);
    celluleStatut(ligne.insertCell(), s);
    ligne.insertCell().append(lienDetailSoutenance(s, e));
  }
}

let rapportCourant = null;

function initialiserVerification() {
  const enseignantId = acteurDemo("enseignant");
  const id = lireIdUrl();
  rapportCourant = projets.find((p) => p.id === id && p.encadrantId === enseignantId) || null;
  $("ficheAbsente").hidden = Boolean(rapportCourant);
  $("ficheRapport").hidden = !rapportCourant;
  if (!rapportCourant) {
    ecrire("titreFiche", "Rapport indisponible");
    ecrire("sousTitreFiche", "Aucun rapport à vérifier à cette adresse.");
    return;
  }
  const p = rapportCourant;
  const e = parId(etudiants, p.etudiantId);
  ecrire("titreFiche", p.titre);
  ecrire("sousTitreFiche", "Rapport déposé par " + nomComplet(e));
  $("couvertureFiche").src = p.couverture;
  $("couvertureFiche").alt = "Couverture du projet « " + p.titre + " »";
  ecrire("descriptionRapport", p.description);
  remplirListe($("motsClesRapport"), p.motsCles);
  $("lienRapport").href = p.rapport;
  remplirDetails($("detailsFiche"), [
    ["Étudiant", nomComplet(e)],
    ["Matricule", e.matricule],
    ["Filière", e.filiere],
    ["Domaine", p.domaine],
    ["Encadrant", enseignantNom(p.encadrantId)],
    ["Entreprise", p.entreprise || "Projet interne"]
  ]);
  if (remarquesInitiales[p.id]) ajouterHistorique("À corriger", remarquesInitiales[p.id]);
  actualiserStatutRapport();
  $("boutonValider").addEventListener("click", validerRapport);
  $("boutonCorrection").addEventListener("click", demanderCorrection);
}

function actualiserStatutRapport() {
  $("statutRapportFiche").replaceChildren(badge(rapportCourant.statut));
  $("boutonValider").disabled = rapportCourant.statut === "Validé";
  $("historiqueVide").hidden = $("historique").children.length > 0;
}

function ajouterHistorique(decision, commentaire) {
  const ligne = element("li");
  ligne.append(element("strong", "", decision), element("p", "", commentaire || "Sans remarque."));
  $("historique").prepend(ligne);
}

function enregistrerDecision(statut, confirmation) {
  rapportCourant.statut = statut;
  ajouterHistorique(statut, $("remarques").value.trim());
  $("remarques").value = "";
  nettoyerEtats($("formDecision"));
  actualiserStatutRapport();
  afficherMessage("messageDecision", confirmation, true);
}

function validerRapport() {
  enregistrerDecision("Validé", "Rapport validé dans cette page. Rien n’a été transmis à l’étudiant.");
}

/* Une demande de correction doit toujours être motivée (règle RM06). */
function demanderCorrection() {
  const remarques = $("remarques");
  afficherMessage("messageDecision", "");
  const motivee = afficherEtat(
    remarques,
    "erreurRemarques",
    remarques.value.trim() ? "" : "Expliquez la correction attendue avant de l’envoyer."
  );
  if (!motivee) {
    remarques.focus();
    return;
  }
  enregistrerDecision(
    "À corriger",
    "Demande de correction enregistrée dans cette page. Rien n’a été transmis à l’étudiant."
  );
}

/* 9. ADMINISTRATION : PLANIFICATION ET SUIVI ============================== */

let soutenanceEditee = null;

/* Créneau en conflit dans la même salle, ou undefined si la salle est libre.
   La ligne éditée, les annulations et les reports sont exclus. */
function verifierDisponibiliteSalle(donnees, idExclu = null) {
  return soutenances.find(
    (s) => s.id !== idExclu && estActive(s) && s.salleId === donnees.salleId && memeCreneau(s, donnees)
  );
}

/* Même contrôle pour les enseignants : un seul membre partagé suffit. */
function verifierDisponibiliteJury(donnees, idExclu = null) {
  const demandes = membresJury(parId(jurys, donnees.juryId));
  for (const s of soutenances) {
    if (s.id === idExclu || !estActive(s) || !memeCreneau(s, donnees)) continue;
    const commun = membresJury(parId(jurys, s.juryId)).find((id) => demandes.includes(id));
    if (commun) return { s, enseignantId: commun };
  }
  return undefined;
}

/* Rassemble les conflits d'un créneau sous forme de phrases. */
function listerConflits(donnees, idExclu) {
  const conflits = [];
  const salle = verifierDisponibiliteSalle(donnees, idExclu);
  const jury = verifierDisponibiliteJury(donnees, idExclu);
  if (salle)
    conflits.push(salleNom(donnees.salleId) + " est déjà réservée de " + salle.debut + " à " + salle.fin + ".");
  if (jury)
    conflits.push(
      enseignantNom(jury.enseignantId) + " siège déjà dans un jury de " + jury.s.debut + " à " + jury.s.fin + "."
    );
  return conflits;
}

/* Soutenance déjà en cours dans la même salle ou avec un enseignant commun. */
function occupationEnCours(soutenance) {
  const membres = membresJury(parId(jurys, soutenance.juryId));
  return soutenances.find(
    (s) =>
      s.id !== soutenance.id &&
      s.statut === "En cours" &&
      s.date === soutenance.date &&
      (s.salleId === soutenance.salleId || membresJury(parId(jurys, s.juryId)).some((id) => membres.includes(id)))
  );
}

/* Alertes internes : un retard qui déborde sur le créneau suivant. */
function alertesInternes() {
  const resultat = [];
  for (const s of soutenances.filter((item) => statutAffiche(item) === "En retard")) {
    const decale = { ...s, debut: ajouterMinutes(s.debut, s.retard), fin: ajouterMinutes(s.fin, s.retard) };
    const suivante = soutenances.find(
      (autre) =>
        autre.id !== s.id &&
        autre.statut === "Programmée" &&
        autre.debut >= s.fin &&
        autre.salleId === s.salleId &&
        memeCreneau(decale, autre)
    );
    if (suivante) {
      resultat.push({
        type: "danger",
        icon: "!",
        tag: "À arbitrer",
        titre: "Le retard déborde en " + salleNom(s.salleId),
        message:
          "Fin estimée à " + decale.fin + ", alors que la soutenance suivante est prévue à " + suivante.debut + "."
      });
    }
  }
  return resultat;
}

function filtrerPlanning() {
  const recherche = $("recherchePlanning").value;
  const salle = $("filtreSallePlanning").value;
  const statut = $("filtreStatutPlanning").value;
  return soutenances
    .map(fiche)
    .filter(
      ({ s, p, e }) =>
        contient(nomComplet(e) + " " + p.titre, recherche) &&
        (!salle || s.salleId === Number(salle)) &&
        (!statut || statutAffiche(s) === statut)
    )
    .sort((a, b) => (a.s.date + a.s.debut).localeCompare(b.s.date + b.s.debut) || a.s.salleId - b.s.salleId);
}

function afficherPlanning() {
  const corps = $("corpsPlanning");
  const resultats = filtrerPlanning();
  corps.replaceChildren();
  ecrire("nombrePlanning", plural(resultats.length, "soutenance", "soutenances") + " sur " + soutenances.length);
  if (!resultats.length)
    ligneVide(corps, 7, "Aucune soutenance trouvée", "Modifiez les filtres pour afficher les résultats.");
  for (const { s, p, e, j } of resultats) {
    const ligne = corps.insertRow();
    celluleHoraire(ligne.insertCell(), s);
    ligne.insertCell().append(blocEtudiant(e));
    ligne.insertCell().append(element("div", "project", p.titre));
    celluleSalle(ligne.insertCell(), s);
    const jury = ligne.insertCell();
    jury.append(element("strong", "salle", "Jury " + j.id), element("span", "secondary", enseignantNom(j.presidentId)));
    celluleStatut(ligne.insertCell(), s);
    const bouton = element("button", "detail-link", "Modifier");
    bouton.type = "button";
    bouton.disabled = s.statut !== "Programmée" && s.statut !== "Reportée";
    bouton.setAttribute("aria-label", "Modifier la soutenance de " + nomComplet(e));
    bouton.addEventListener("click", () => ouvrirEdition(s.id));
    ligne.insertCell().append(bouton);
  }
}

function afficherSuiviAdmin() {
  const zone = $("listeSuiviAdmin");
  zone.replaceChildren();
  /* Actions possibles selon le statut : [libellé, nouveau statut, classe]. */
  const actions = {
    Programmée: [
      ["Démarrer", "En cours", "btn-primary"],
      ["Reporter", "Reportée", "btn-outline"],
      ["Annuler", "Annulée", "btn-danger"]
    ],
    "En cours": [["Clôturer", "Terminée", "btn-primary"]],
    Reportée: [["Annuler", "Annulée", "btn-danger"]],
    Annulée: [["Rétablir", "Programmée", "btn-outline"]],
    Terminée: []
  };
  const liste = soutenances
    .map(fiche)
    .sort((a, b) => (a.s.date + a.s.debut).localeCompare(b.s.date + b.s.debut) || a.s.salleId - b.s.salleId);
  for (const { s, p, e } of liste) {
    const ligne = element("article", "ligne-suivi");
    const horaire = element("div");
    celluleHoraire(horaire, s);
    const sujet = element("div");
    sujet.append(element("h3", "", p.titre), element("span", "secondary", nomComplet(e) + " · " + salleNom(s.salleId)));
    const statut = element("div");
    celluleStatut(statut, s);
    const boutons = element("div", "ligne-actions");

    if (s.statut === "Programmée") {
      const etiquette = element("label", "retard", "Retard (min)");
      const champ = element("input");
      champ.type = "number";
      champ.min = "0";
      champ.step = "1";
      champ.value = String(s.retard);
      champ.setAttribute("aria-label", "Retard en minutes pour " + nomComplet(e));
      champ.addEventListener("change", () => changerRetard(s.id, champ.value));
      etiquette.append(champ);
      boutons.append(etiquette);
    }
    if (s.statut === "Reportée") {
      const replanifier = element("button", "btn btn-primary btn-petit", "Replanifier");
      replanifier.type = "button";
      replanifier.addEventListener("click", () => ouvrirEdition(s.id));
      boutons.append(replanifier);
    }
    for (const [libelle, nouveau, classe] of actions[s.statut]) {
      const bouton = element("button", "btn btn-petit " + classe, libelle);
      bouton.type = "button";
      bouton.setAttribute("aria-label", libelle + " la soutenance de " + nomComplet(e));
      bouton.addEventListener("click", () => changerStatut(s.id, nouveau));
      boutons.append(bouton);
    }
    if (s.statut === "Terminée") boutons.append(element("span", "secondary", "Aucune action restante"));
    ligne.append(horaire, sujet, statut, boutons);
    zone.append(ligne);
  }
}

function actualiserAdmin() {
  afficherStatistiques();
  afficherPlanning();
  afficherSuiviAdmin();
  afficherAlertes([...alertesInternes(), ...construireAlertes(soutenances)]);
  remplirProjetsEligibles();
}

/* RM05 : Programmée → En cours → Terminée ; reports et annulations signalés. */
function changerStatut(id, nouveau) {
  const s = parId(soutenances, id);
  let refus = "";
  if (nouveau === "En cours") {
    const occupation = occupationEnCours(s);
    if (occupation) {
      refus =
        "Impossible de démarrer : " +
        (occupation.salleId === s.salleId ? salleNom(s.salleId) + " est occupée" : "un membre du jury est occupé") +
        ". Clôturez d’abord la soutenance de " +
        occupation.debut +
        ".";
    }
  } else if (nouveau === "Programmée") {
    const doublon = soutenances.some(
      (autre) => autre.id !== id && autre.projetId === s.projetId && autre.statut !== "Annulée"
    );
    const conflits = listerConflits(s, id);
    if (doublon) refus = "Ce projet a déjà une autre soutenance active.";
    else if (conflits.length) refus = "Impossible de rétablir ce créneau. " + conflits.join(" ");
  }
  if (refus) {
    afficherMessage("messageSuivi", refus);
    return false;
  }
  s.statut = nouveau;
  if (nouveau === "Reportée" || nouveau === "Annulée") s.retard = 0;
  actualiserAdmin();
  afficherMessage(
    "messageSuivi",
    "Soutenance de " + nomComplet(fiche(s).e) + " : " + nouveau.toLowerCase() + ".",
    true
  );
  return true;
}

function changerRetard(id, saisie) {
  const s = parId(soutenances, id);
  if (!/^\d{1,3}$/.test(saisie.trim())) {
    afficherSuiviAdmin();
    afficherMessage("messageSuivi", "Le retard doit être un nombre entier de minutes, entre 0 et 999.");
    return;
  }
  s.retard = Number(saisie);
  actualiserAdmin();
  afficherMessage(
    "messageSuivi",
    s.retard ? "Retard de " + s.retard + " minutes enregistré." : "Retard supprimé.",
    true
  );
}

/* RM03 : rapport validé, session 2027, aucune autre soutenance active. */
function projetsEligibles() {
  return projets.filter(
    (p) =>
      p.annee === 2027 &&
      p.statut === "Validé" &&
      !soutenances.some((s) => s.projetId === p.id && s.statut !== "Annulée" && s.id !== soutenanceEditee)
  );
}

function remplirProjetsEligibles() {
  const select = $("projetPlanif");
  const choix = select.value;
  const liste = projetsEligibles();
  select.length = 1; /* conserve « Choisir un projet » */
  remplirSelect(
    select,
    liste.map((p) => [p.id, p.titre + " — " + nomComplet(parId(etudiants, p.etudiantId))])
  );
  if (liste.some((p) => String(p.id) === choix)) select.value = choix;
  $("aucunProjet").hidden = liste.length > 0;
}

function lirePlanification() {
  return {
    projetId: Number($("projetPlanif").value),
    date: $("datePlanif").value,
    debut: $("debutPlanif").value,
    fin: $("finPlanif").value,
    salleId: Number($("sallePlanif").value),
    juryId: Number($("juryPlanif").value),
    retard: $("retardPlanif").value.trim() === "" ? NaN : Number($("retardPlanif").value)
  };
}

function verifierPlanification(donnees) {
  let messageFin = "";
  if (!donnees.fin) messageFin = "Indiquez l’heure de fin.";
  else if (donnees.debut && donnees.debut >= donnees.fin) messageFin = "La fin doit être après le début.";
  const resultats = [
    afficherEtat($("projetPlanif"), "erreurProjetPlanif", donnees.projetId ? "" : "Choisissez un projet validé."),
    afficherEtat($("datePlanif"), "erreurDatePlanif", donnees.date ? "" : "Indiquez la date."),
    afficherEtat($("debutPlanif"), "erreurDebutPlanif", donnees.debut ? "" : "Indiquez l’heure de début."),
    afficherEtat($("finPlanif"), "erreurFinPlanif", messageFin),
    afficherEtat($("sallePlanif"), "erreurSallePlanif", donnees.salleId ? "" : "Choisissez une salle."),
    afficherEtat(
      $("retardPlanif"),
      "erreurRetardPlanif",
      Number.isInteger(donnees.retard) && donnees.retard >= 0 && donnees.retard <= 999
        ? ""
        : "Indiquez un nombre entier de minutes, de 0 à 999."
    ),
    afficherEtat($("juryPlanif"), "erreurJuryPlanif", donnees.juryId ? "" : "Choisissez un jury.")
  ];
  return !resultats.includes(false);
}

/* Ajoute une soutenance, ou transmet à modifierSoutenance() en édition. */
function ajouterSoutenance(event) {
  event.preventDefault();
  afficherMessage("messagePlanification", "");
  const donnees = lirePlanification();
  if (!verifierPlanification(donnees)) {
    allerPremiereErreur($("formPlanification"));
    return;
  }
  const conflits = listerConflits(donnees, soutenanceEditee);
  if (conflits.length) {
    afficherMessage("messagePlanification", "Créneau refusé. " + conflits.join(" "));
    return;
  }
  const edition = soutenanceEditee !== null;
  if (edition) {
    modifierSoutenance(soutenanceEditee, donnees);
  } else {
    const id = Math.max(...soutenances.map((s) => s.id)) + 1;
    soutenances.push({ id, ...donnees, statut: "Programmée", ancienneSalleId: null });
  }
  quitterEdition();
  actualiserAdmin();
  ouvrirOnglet("ongletPlanning");
  notifier(edition ? "Soutenance modifiée." : "Soutenance ajoutée au planning.");
}

/* Met à jour l'objet en mémoire et garde la trace d'un changement de salle. */
function modifierSoutenance(id, donnees) {
  const s = parId(soutenances, id);
  if (s.salleId !== donnees.salleId) s.ancienneSalleId = s.salleId;
  Object.assign(s, donnees, { statut: "Programmée" });
}

function ouvrirEdition(id) {
  const s = parId(soutenances, id);
  soutenanceEditee = id;
  nettoyerEtats($("formPlanification"));
  afficherMessage("messagePlanification", "");
  remplirProjetsEligibles();
  $("projetPlanif").value = String(s.projetId);
  $("datePlanif").value = s.date;
  $("debutPlanif").value = s.debut;
  $("finPlanif").value = s.fin;
  $("sallePlanif").value = String(s.salleId);
  $("juryPlanif").value = String(s.juryId);
  $("retardPlanif").value = String(s.retard);
  ecrire("titrePlanification", "Modifier une soutenance");
  ecrire("boutonPlanification", "Enregistrer les modifications");
  $("annulerEdition").hidden = false;
  ouvrirOnglet("ongletAjouter");
  $("datePlanif").focus();
}

function quitterEdition() {
  soutenanceEditee = null;
  $("formPlanification").reset();
  nettoyerEtats($("formPlanification"));
  afficherMessage("messagePlanification", "");
  ecrire("titrePlanification", "Ajouter une soutenance");
  ecrire("boutonPlanification", "Ajouter au planning");
  $("annulerEdition").hidden = true;
  remplirProjetsEligibles();
}

function initialiserAdmin() {
  const optionsSalles = salles.map((salle) => [salle.id, salle.nom]);
  remplirSelect($("filtreSallePlanning"), optionsSalles);
  remplirSelect($("sallePlanif"), optionsSalles);
  remplirSelect(
    $("juryPlanif"),
    jurys.map((j) => [j.id, "Jury " + j.id + " — " + membresJury(j).map(enseignantNom).join(", ")])
  );
  $("recherchePlanning").addEventListener("input", afficherPlanning);
  $("filtreSallePlanning").addEventListener("change", afficherPlanning);
  $("filtreStatutPlanning").addEventListener("change", afficherPlanning);
  $("formPlanification").addEventListener("submit", ajouterSoutenance);
  $("annulerEdition").addEventListener("click", () => {
    quitterEdition();
    ouvrirOnglet("ongletPlanning");
  });
  actualiserAdmin();
}

/* 10. MENU, ONGLETS ET INITIALISATION ===================================== */

function ouvrirOnglet(id) {
  const choisi = $(id);
  for (const onglet of choisi.parentElement.children) {
    const actif = onglet === choisi;
    onglet.setAttribute("aria-selected", String(actif));
    onglet.tabIndex = actif ? 0 : -1;
    $(onglet.getAttribute("aria-controls")).hidden = !actif;
  }
}

function initialiserOnglets() {
  for (const onglet of document.getElementsByName("onglet")) {
    onglet.addEventListener("click", () => ouvrirOnglet(onglet.id));
    onglet.addEventListener("keydown", (event) => {
      let voisin = null;
      if (event.key === "ArrowRight") voisin = onglet.nextElementSibling || onglet.parentElement.firstElementChild;
      if (event.key === "ArrowLeft") voisin = onglet.previousElementSibling || onglet.parentElement.lastElementChild;
      if (!voisin) return;
      event.preventDefault();
      ouvrirOnglet(voisin.id);
      voisin.focus();
    });
  }
}

function initialiserMenu() {
  function basculer(ouvert) {
    $("navigation").classList.toggle("open", ouvert);
    $("menuToggle").setAttribute("aria-expanded", String(ouvert));
  }
  $("menuToggle").addEventListener("click", () => basculer(!$("navigation").classList.contains("open")));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && $("navigation").classList.contains("open")) {
      basculer(false);
      $("menuToggle").focus();
    }
  });
  for (const bouton of document.getElementsByName("boutonFermer")) {
    bouton.addEventListener("click", () => $(bouton.dataset.close).close());
  }
}

/* Filtres de Programme et Suivi. */
function initialiserFiltresSoutenances() {
  remplirSelect(
    $("filtreSalle"),
    salles.map((salle) => [salle.id, salle.nom])
  );
  $("rechercheSoutenance").addEventListener("input", filtrerSoutenances);
  for (const id of ["filtreDate", "filtreSalle", "filtreStatut"]) $(id).addEventListener("change", filtrerSoutenances);
  $("formFiltres").addEventListener("submit", (event) => event.preventDefault());
  $("resetFiltres").addEventListener("click", () => {
    $("formFiltres").reset();
    filtrerSoutenances();
    $("rechercheSoutenance").focus();
  });
  afficherStatistiques();
  afficherAlertes();
  filtrerSoutenances();
}

function initialiserBibliotheque() {
  const publies = projets.filter((p) => p.publiable);
  const domaines = [...new Set(publies.map((p) => p.domaine))].sort((a, b) => a.localeCompare(b, "fr"));
  const annees = [...new Set(publies.map((p) => p.annee))].sort((a, b) => b - a);
  remplirSelect(
    $("filtreDomaine"),
    domaines.map((d) => [d, d])
  );
  remplirSelect(
    $("filtreAnnee"),
    annees.map((a) => [a, a])
  );
  $("rechercheProjet").addEventListener("input", filtrerProjets);
  $("filtreDomaine").addEventListener("change", filtrerProjets);
  $("filtreAnnee").addEventListener("change", filtrerProjets);
  $("formProjets").addEventListener("submit", (event) => event.preventDefault());
  $("resetProjets").addEventListener("click", () => {
    $("formProjets").reset();
    filtrerProjets();
    $("rechercheProjet").focus();
  });
  filtrerProjets();
}

/* Chaque page déclare son identifiant sur <main> : seul son code est lancé. */
const initialisations = {
  pageAccueil: initialiserAccueil,
  pageProgramme: initialiserFiltresSoutenances,
  pageSuivi: initialiserFiltresSoutenances,
  pageSoutenance: afficherDetailSoutenance,
  pageProjets: initialiserBibliotheque,
  pageProjet: afficherDetailProjet,
  pageContact: initialiserContact,
  pageConnexion: initialiserConnexion,
  pageInscription: initialiserInscription,
  pageEtudiant: afficherDashboardEtudiant,
  pageDepot: initialiserDepot,
  pageEnseignant: afficherRapports,
  pageVerification: initialiserVerification,
  pageAdmin: initialiserAdmin
};

initialiserMenu();
initialiserOnglets();
for (const [page, initialiser] of Object.entries(initialisations)) {
  if (document.getElementById(page)) initialiser();
}
