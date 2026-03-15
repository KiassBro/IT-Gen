import { User, Cotisation, AllocationMaison, Actualite, Commentaire, UserRole } from "@/types/api";

// Données utilisateur fictives avec nouvelles adresses email
export const fakeUsers: User[] = [
  {
    id: 1,
    nom: "Admin Principal",
    email: "pdg@itgen.com",
    role: "PDG",
    date_creation: "2024-01-01T00:00:00Z",
  },
  {
    id: 2,
    nom: "Gestionnaire",
    email: "gestionnaire@itgen.com",
    role: "GESTIONNAIRE",
    date_creation: "2024-01-05T00:00:00Z",
  },
  {
    id: 3,
    nom: "Membre Simple",
    email: "membre@itgen.com",
    role: "MEMBRE",
    date_creation: "2024-01-10T00:00:00Z",
  },
  {
    id: 4,
    nom: "Julien Dubois",
    email: "julien@itgen.com",
    role: "MEMBRE",
    date_creation: "2024-02-15T00:00:00Z",
  },
  {
    id: 5,
    nom: "Sophie Martin",
    email: "sophie@itgen.com",
    role: "MEMBRE",
    date_creation: "2024-02-20T00:00:00Z",
  },
];

// Mot de passe fictif pour tous les utilisateurs - mettre à jour les clés pour correspondre aux nouvelles adresses email
export const fakePasswords: Record<string, string> = {
  "pdg@itgen.com": "pdg123",
  "gestionnaire@itgen.com": "gestion123",
  "membre@itgen.com": "membre123",
  "julien@itgen.com": "julien123",
  "sophie@itgen.com": "sophie123",
};

// Données de cotisation fictives
export const fakeCotisations: Cotisation[] = [
  {
    id: 1,
    user_id: 3,
    montant: 100.0,
    date: "2024-01-15T00:00:00Z",
    description: "Cotisation mensuelle Janvier",
  },
  {
    id: 2,
    user_id: 4,
    montant: 100.0,
    date: "2024-01-15T00:00:00Z",
    description: "Cotisation mensuelle Janvier",
  },
  {
    id: 3,
    user_id: 5,
    montant: 100.0,
    date: "2024-01-15T00:00:00Z",
    description: "Cotisation mensuelle Janvier",
  },
  {
    id: 4,
    user_id: 3,
    montant: 100.0,
    date: "2024-02-15T00:00:00Z",
    description: "Cotisation mensuelle Février",
  },
  {
    id: 5,
    user_id: 4,
    montant: 100.0,
    date: "2024-02-15T00:00:00Z",
    description: "Cotisation mensuelle Février",
  },
  {
    id: 6,
    user_id: 5,
    montant: 100.0,
    date: "2024-02-15T00:00:00Z",
    description: "Cotisation mensuelle Février",
  },
];

// Données d'allocation maison fictives
export const fakeAllocations: AllocationMaison[] = [
  {
    id: 1,
    user_id: 3,
    montant: 350.0,
    date: "2024-03-01T00:00:00Z",
    description: "Aide au loyer Mars",
  },
  {
    id: 2,
    user_id: 4,
    montant: 300.0,
    date: "2024-03-05T00:00:00Z",
    description: "Aide aux factures Mars",
  },
  {
    id: 3,
    user_id: 5,
    montant: 400.0,
    date: "2024-03-10T00:00:00Z",
    description: "Aide médicale Mars",
  },
];

// Données d'actualité fictives
export const fakeActualites: Actualite[] = [
  {
    id: 1,
    titre: "Assemblée générale annuelle",
    contenu: "L'assemblée générale annuelle se tiendra le 15 mai 2024 à 14h00 au siège de l'association. Tous les membres sont invités à participer pour discuter des projets à venir et élire les nouveaux membres du bureau.\n\nL'ordre du jour sera le suivant :\n- Bilan financier de l'année écoulée\n- Présentation des projets pour 2024-2025\n- Élection du nouveau bureau\n- Questions diverses\n\nUne collation sera servie à l'issue de la réunion.",
    auteur_id: 1,
    date_publication: "2024-04-01T10:00:00Z",
  },
  {
    id: 2,
    titre: "Nouveau système de cotisations",
    contenu: "Chers membres,\n\nNous sommes heureux de vous annoncer la mise en place d'un nouveau système de cotisations qui sera plus flexible et adapté aux situations de chacun. À partir du mois prochain, vous pourrez choisir entre un paiement mensuel, trimestriel ou annuel selon votre préférence.\n\nCette nouvelle approche vise à faciliter la gestion de vos cotisations tout en garantissant la stabilité financière de notre association.\n\nPour toute question, n'hésitez pas à contacter notre équipe de gestion.",
    auteur_id: 1,
    date_publication: "2024-04-10T14:30:00Z",
  },
  {
    id: 3,
    titre: "Projet d'entraide communautaire",
    contenu: "Notre association lance un nouveau projet d'entraide communautaire visant à renforcer les liens entre nos membres et à offrir un soutien supplémentaire aux personnes en difficulté.\n\nNous recherchons des volontaires pour participer à ce projet qui débutera le mois prochain. Votre engagement peut être ponctuel ou régulier selon vos disponibilités.\n\nUne réunion d'information sera organisée le 25 avril à 18h00 en visioconférence. Le lien sera envoyé par email dans les prochains jours.",
    auteur_id: 2,
    date_publication: "2024-04-15T09:45:00Z",
  },
];

// Données de commentaire fictives
export const fakeCommentaires: Commentaire[] = [
  {
    id: 1,
    actualite_id: 1,
    auteur_id: 3,
    contenu: "Je serai présent à l'assemblée générale. Merci pour l'organisation.",
    date_commentaire: "2024-04-02T11:23:00Z",
  },
  {
    id: 2,
    actualite_id: 1,
    auteur_id: 4,
    contenu: "Est-ce qu'il sera possible d'assister à distance pour ceux qui ne peuvent pas se déplacer ?",
    date_commentaire: "2024-04-02T14:15:00Z",
  },
  {
    id: 3,
    actualite_id: 1,
    auteur_id: 1,
    contenu: "Oui, nous mettrons en place une visioconférence pour ceux qui ne peuvent pas être présents. Les détails seront envoyés par email la semaine prochaine.",
    date_commentaire: "2024-04-02T16:30:00Z",
  },
  {
    id: 4,
    actualite_id: 2,
    auteur_id: 3,
    contenu: "C'est une excellente nouvelle ! Le paiement annuel sera parfait pour moi.",
    date_commentaire: "2024-04-11T08:45:00Z",
  },
  {
    id: 5,
    actualite_id: 3,
    auteur_id: 5,
    contenu: "Je suis très intéressé(e) par ce projet et je souhaite m'impliquer. J'assisterai à la réunion d'information.",
    date_commentaire: "2024-04-16T10:20:00Z",
  },
];

// Fonction pour enrichir les données avec les relations
export const enrichData = () => {
  // Enrichir les cotisations avec les données utilisateur
  const enrichedCotisations = fakeCotisations.map(cotisation => {
    const user = fakeUsers.find(u => u.id === cotisation.user_id);
    return { ...cotisation, user };
  });

  // Enrichir les allocations avec les données utilisateur
  const enrichedAllocations = fakeAllocations.map(allocation => {
    const user = fakeUsers.find(u => u.id === allocation.user_id);
    return { ...allocation, user };
  });

  // Enrichir les actualités avec les données auteur
  const enrichedActualites = fakeActualites.map(actualite => {
    const auteur = fakeUsers.find(u => u.id === actualite.auteur_id);
    return { ...actualite, auteur };
  });

  // Enrichir les commentaires avec les données auteur
  const enrichedCommentaires = fakeCommentaires.map(commentaire => {
    const auteur = fakeUsers.find(u => u.id === commentaire.auteur_id);
    return { ...commentaire, auteur };
  });

  return {
    users: fakeUsers,
    cotisations: enrichedCotisations,
    allocations: enrichedAllocations,
    actualites: enrichedActualites,
    commentaires: enrichedCommentaires,
  };
};

// Gestionnaire de token fictif
export const fakeTokens = {
  generateTokens: (userId: number) => {
    return {
      access: `fake-access-token-user-${userId}-${Date.now()}`,
      refresh: `fake-refresh-token-user-${userId}-${Date.now()}`,
    };
  }
};

// Fonction utilitaire pour simuler un délai de réseau
export const simulateNetworkDelay = (min = 200, max = 600) => {
  const delay = Math.floor(Math.random() * (max - min + 1)) + min;
  return new Promise(resolve => setTimeout(resolve, delay));
};
