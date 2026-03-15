
export type UserRole = "PDG" | "GESTIONNAIRE" | "MEMBRE";

export interface User {
  id: number;
  nom: string;
  email: string;
  role: UserRole;
  date_creation: string;
}

export interface Cotisation {
  id: number;
  user_id: number;
  montant: number;
  date: string;
  description: string;
  user?: User;
}

export interface AllocationMaison {
  id: number;
  user_id: number;
  montant: number;
  date: string;
  description: string;
  user?: User;
}

export interface Actualite {
  id: number;
  titre: string;
  contenu: string;
  auteur_id: number;
  date_publication: string;
  auteur?: User;
}

export interface Commentaire {
  id: number;
  actualite_id: number;
  auteur_id: number;
  contenu: string;
  date_commentaire: string;
  auteur?: User;
}

export interface AuthTokens {
  access: string;
  refresh: string;
}
