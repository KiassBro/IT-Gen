
import { refreshToken, getAuthHeader, getCurrentUserSync } from "./auth";
import { toast } from "sonner";
import { 
  fakeUsers, 
  fakeCotisations, 
  fakeAllocations, 
  fakeActualites, 
  fakeCommentaires,
  simulateNetworkDelay,
  enrichData
} from "@/data/fakeData";
import { Actualite, AllocationMaison, Commentaire, Cotisation, User } from "@/types/api";

const API_BASE_URL = "http://127.0.0.1:8000/api";

// Données en mémoire pour simuler une base de données
let users = [...fakeUsers];
let cotisations = [...fakeCotisations];
let allocations = [...fakeAllocations];
let actualites = [...fakeActualites];
let commentaires = [...fakeCommentaires];

// Fonction pour vérifier les permissions
const checkPermission = (endpoint: string, method: string): boolean => {
  const currentUser = getCurrentUserSync();
  if (!currentUser) return false;

  const role = currentUser.role;
  const userId = currentUser.id;

  // Vérification des permissions selon le rôle et l'endpoint
  if (endpoint.startsWith("/users")) {
    // Seul le PDG peut gérer les utilisateurs
    if (method !== "GET" && role !== "PDG") return false;
  }
  else if (endpoint.startsWith("/cotisations") || endpoint.startsWith("/allocations")) {
    // Les gestionnaires peuvent tout faire, les autres peuvent seulement consulter
    if (method !== "GET" && role !== "PDG" && role !== "GESTIONNAIRE") return false;
  }
  else if (endpoint.startsWith("/actualites")) {
    // Seul le PDG peut créer, modifier ou supprimer des actualités
    if (method !== "GET" && role !== "PDG") return false;
  }
  else if (endpoint.startsWith("/commentaires")) {
    // Tout le monde peut commenter, mais seulement l'auteur ou le PDG peut modifier/supprimer
    if (method !== "GET" && method !== "POST") {
      // Extraire l'ID du commentaire si présent
      const commentId = parseInt(endpoint.split("/").pop() || "0");
      if (commentId) {
        const comment = commentaires.find(c => c.id === commentId);
        // Vérifier si l'utilisateur est l'auteur ou PDG
        if (comment && comment.auteur_id !== userId && role !== "PDG") {
          return false;
        }
      }
    }
  }

  return true;
};

// Simuler le comportement du backend
const fetcher = async <T>(
  url: string,
  options?: RequestInit
): Promise<T> => {
  try {
    await simulateNetworkDelay();

    // Extraire les composants de l'URL
    const path = url.split("?")[0];
    const method = options?.method || "GET";
    
    // Ne pas vérifier l'authentification pour les routes de token
    if (path !== "/token/" && path !== "/token/refresh/") {
      // Vérifier les permissions
      const hasPermission = checkPermission(path, method);
      if (!hasPermission) {
        throw new Error("Vous n'avez pas les droits pour effectuer cette action");
      }
    }
    
    // Traiter la demande en fonction de l'endpoint
    if (path === "/users/") {
      if (method === "GET") {
        return users as unknown as T;
      } else if (method === "POST") {
        const body = JSON.parse(options?.body as string);
        const newUser: User = {
          id: users.length + 1,
          nom: body.nom,
          email: body.email,
          role: body.role,
          date_creation: new Date().toISOString(),
        };
        users.push(newUser);
        return newUser as unknown as T;
      }
    } 
    else if (path.match(/^\/users\/\d+\/$/)) {
      const id = parseInt(path.split("/")[2]);
      const userIndex = users.findIndex(u => u.id === id);
      
      if (userIndex === -1) {
        throw new Error("Utilisateur non trouvé");
      }
      
      if (method === "GET") {
        return users[userIndex] as unknown as T;
      } else if (method === "PATCH" || method === "PUT") {
        const body = JSON.parse(options?.body as string);
        users[userIndex] = { ...users[userIndex], ...body };
        return users[userIndex] as unknown as T;
      } else if (method === "DELETE") {
        const deletedUser = users[userIndex];
        users.splice(userIndex, 1);
        return {} as unknown as T;
      }
    }
    else if (path === "/cotisations/") {
      if (method === "GET") {
        const enrichedData = enrichData();
        return enrichedData.cotisations as unknown as T;
      } else if (method === "POST") {
        const body = JSON.parse(options?.body as string);
        const newCotisation: Cotisation = {
          id: cotisations.length + 1,
          user_id: body.user_id,
          montant: body.montant,
          date: body.date || new Date().toISOString(),
          description: body.description,
        };
        cotisations.push(newCotisation);
        
        // Ajout des données d'utilisateur
        const user = users.find(u => u.id === newCotisation.user_id);
        const enrichedCotisation = { ...newCotisation, user };
        
        return enrichedCotisation as unknown as T;
      }
    }
    else if (path.match(/^\/cotisations\/\d+\/$/)) {
      const id = parseInt(path.split("/")[2]);
      const cotisationIndex = cotisations.findIndex(c => c.id === id);
      
      if (cotisationIndex === -1) {
        throw new Error("Cotisation non trouvée");
      }
      
      if (method === "GET") {
        const user = users.find(u => u.id === cotisations[cotisationIndex].user_id);
        return { ...cotisations[cotisationIndex], user } as unknown as T;
      } else if (method === "PATCH" || method === "PUT") {
        const body = JSON.parse(options?.body as string);
        cotisations[cotisationIndex] = { ...cotisations[cotisationIndex], ...body };
        
        // Ajout des données d'utilisateur
        const user = users.find(u => u.id === cotisations[cotisationIndex].user_id);
        return { ...cotisations[cotisationIndex], user } as unknown as T;
      } else if (method === "DELETE") {
        cotisations.splice(cotisationIndex, 1);
        return {} as unknown as T;
      }
    }
    else if (path === "/allocations/") {
      if (method === "GET") {
        const enrichedData = enrichData();
        return enrichedData.allocations as unknown as T;
      } else if (method === "POST") {
        const body = JSON.parse(options?.body as string);
        const newAllocation: AllocationMaison = {
          id: allocations.length + 1,
          user_id: body.user_id,
          montant: body.montant,
          date: body.date || new Date().toISOString(),
          description: body.description,
        };
        allocations.push(newAllocation);
        
        // Ajout des données d'utilisateur
        const user = users.find(u => u.id === newAllocation.user_id);
        const enrichedAllocation = { ...newAllocation, user };
        
        return enrichedAllocation as unknown as T;
      }
    }
    else if (path.match(/^\/allocations\/\d+\/$/)) {
      const id = parseInt(path.split("/")[2]);
      const allocationIndex = allocations.findIndex(a => a.id === id);
      
      if (allocationIndex === -1) {
        throw new Error("Allocation non trouvée");
      }
      
      if (method === "GET") {
        const user = users.find(u => u.id === allocations[allocationIndex].user_id);
        return { ...allocations[allocationIndex], user } as unknown as T;
      } else if (method === "PATCH" || method === "PUT") {
        const body = JSON.parse(options?.body as string);
        allocations[allocationIndex] = { ...allocations[allocationIndex], ...body };
        
        // Ajout des données d'utilisateur
        const user = users.find(u => u.id === allocations[allocationIndex].user_id);
        return { ...allocations[allocationIndex], user } as unknown as T;
      } else if (method === "DELETE") {
        allocations.splice(allocationIndex, 1);
        return {} as unknown as T;
      }
    }
    else if (path === "/actualites/") {
      if (method === "GET") {
        const enrichedData = enrichData();
        return enrichedData.actualites as unknown as T;
      } else if (method === "POST") {
        const body = JSON.parse(options?.body as string);
        const currentUser = getCurrentUserSync();
        
        const newActualite: Actualite = {
          id: actualites.length + 1,
          titre: body.titre,
          contenu: body.contenu,
          auteur_id: currentUser?.id || body.auteur_id,
          date_publication: body.date_publication || new Date().toISOString(),
        };
        actualites.push(newActualite);
        
        // Ajout des données d'auteur
        const auteur = users.find(u => u.id === newActualite.auteur_id);
        const enrichedActualite = { ...newActualite, auteur };
        
        return enrichedActualite as unknown as T;
      }
    }
    else if (path.match(/^\/actualites\/\d+\/$/)) {
      const id = parseInt(path.split("/")[2]);
      const actualiteIndex = actualites.findIndex(a => a.id === id);
      
      if (actualiteIndex === -1) {
        throw new Error("Actualité non trouvée");
      }
      
      if (method === "GET") {
        const auteur = users.find(u => u.id === actualites[actualiteIndex].auteur_id);
        return { ...actualites[actualiteIndex], auteur } as unknown as T;
      } else if (method === "PATCH" || method === "PUT") {
        const body = JSON.parse(options?.body as string);
        actualites[actualiteIndex] = { ...actualites[actualiteIndex], ...body };
        
        // Ajout des données d'auteur
        const auteur = users.find(u => u.id === actualites[actualiteIndex].auteur_id);
        return { ...actualites[actualiteIndex], auteur } as unknown as T;
      } else if (method === "DELETE") {
        actualites.splice(actualiteIndex, 1);
        // Supprimer également les commentaires liés
        commentaires = commentaires.filter(c => c.actualite_id !== id);
        return {} as unknown as T;
      }
    }
    else if (path === "/commentaires/") {
      if (method === "GET") {
        const enrichedData = enrichData();
        return enrichedData.commentaires as unknown as T;
      } else if (method === "POST") {
        const body = JSON.parse(options?.body as string);
        const currentUser = getCurrentUserSync();
        
        const newCommentaire: Commentaire = {
          id: commentaires.length + 1,
          actualite_id: body.actualite_id,
          auteur_id: currentUser?.id || body.auteur_id,
          contenu: body.contenu,
          date_commentaire: body.date_commentaire || new Date().toISOString(),
        };
        commentaires.push(newCommentaire);
        
        // Ajout des données d'auteur
        const auteur = users.find(u => u.id === newCommentaire.auteur_id);
        const enrichedCommentaire = { ...newCommentaire, auteur };
        
        return enrichedCommentaire as unknown as T;
      }
    }
    else if (path.match(/^\/commentaires\/\d+\/$/)) {
      const id = parseInt(path.split("/")[2]);
      const commentaireIndex = commentaires.findIndex(c => c.id === id);
      
      if (commentaireIndex === -1) {
        throw new Error("Commentaire non trouvé");
      }
      
      if (method === "GET") {
        const auteur = users.find(u => u.id === commentaires[commentaireIndex].auteur_id);
        return { ...commentaires[commentaireIndex], auteur } as unknown as T;
      } else if (method === "PATCH" || method === "PUT") {
        const body = JSON.parse(options?.body as string);
        commentaires[commentaireIndex] = { ...commentaires[commentaireIndex], ...body };
        
        // Ajout des données d'auteur
        const auteur = users.find(u => u.id === commentaires[commentaireIndex].auteur_id);
        return { ...commentaires[commentaireIndex], auteur } as unknown as T;
      } else if (method === "DELETE") {
        commentaires.splice(commentaireIndex, 1);
        return {} as unknown as T;
      }
    }
    else if (path === "/users/me/") {
      const currentUser = getCurrentUserSync();
      if (!currentUser) {
        throw new Error("Non authentifié");
      }
      return currentUser as unknown as T;
    }
    else if (path === "/users/change-password/") {
      // Cette route est gérée par la fonction changePassword dans auth.ts
      return { success: true } as unknown as T;
    }
    else if (path === "/users/logout/") {
      // Cette route est gérée par la fonction logout dans auth.ts
      return { success: true } as unknown as T;
    }
    
    throw new Error(`Endpoint non implémenté: ${path}`);
  } catch (error) {
    console.error("API call failed:", error);
    toast.error(error instanceof Error ? error.message : "Une erreur s'est produite");
    throw error;
  }
};

// CRUD functions for users
export const getUsers = () => fetcher<User[]>("/users/");
export const getUser = (id: number) => fetcher<User>(`/users/${id}/`);
export const createUser = (data: any) => fetcher<User>("/users/", {
  method: "POST",
  body: JSON.stringify(data),
});
export const updateUser = (id: number, data: any) => fetcher<User>(`/users/${id}/`, {
  method: "PATCH",
  body: JSON.stringify(data),
});
export const deleteUser = (id: number) => fetcher<void>(`/users/${id}/`, {
  method: "DELETE",
});

// CRUD functions for cotisations
export const getCotisations = () => fetcher<Cotisation[]>("/cotisations/");
export const getCotisation = (id: number) => fetcher<Cotisation>(`/cotisations/${id}/`);
export const createCotisation = (data: any) => fetcher<Cotisation>("/cotisations/", {
  method: "POST",
  body: JSON.stringify(data),
});
export const updateCotisation = (id: number, data: any) => fetcher<Cotisation>(`/cotisations/${id}/`, {
  method: "PATCH",
  body: JSON.stringify(data),
});
export const deleteCotisation = (id: number) => fetcher<void>(`/cotisations/${id}/`, {
  method: "DELETE",
});

// CRUD functions for allocations
export const getAllocations = () => fetcher<AllocationMaison[]>("/allocations/");
export const getAllocation = (id: number) => fetcher<AllocationMaison>(`/allocations/${id}/`);
export const createAllocation = (data: any) => fetcher<AllocationMaison>("/allocations/", {
  method: "POST",
  body: JSON.stringify(data),
});
export const updateAllocation = (id: number, data: any) => fetcher<AllocationMaison>(`/allocations/${id}/`, {
  method: "PATCH",
  body: JSON.stringify(data),
});
export const deleteAllocation = (id: number) => fetcher<void>(`/allocations/${id}/`, {
  method: "DELETE",
});

// CRUD functions for actualites
export const getActualites = () => fetcher<Actualite[]>("/actualites/");
export const getActualite = (id: number) => fetcher<Actualite>(`/actualites/${id}/`);
export const createActualite = (data: any) => fetcher<Actualite>("/actualites/", {
  method: "POST",
  body: JSON.stringify(data),
});
export const updateActualite = (id: number, data: any) => fetcher<Actualite>(`/actualites/${id}/`, {
  method: "PATCH",
  body: JSON.stringify(data),
});
export const deleteActualite = (id: number) => fetcher<void>(`/actualites/${id}/`, {
  method: "DELETE",
});

// CRUD functions for commentaires
export const getCommentaires = () => fetcher<Commentaire[]>("/commentaires/");
export const getCommentaire = (id: number) => fetcher<Commentaire>(`/commentaires/${id}/`);
export const createCommentaire = (data: any) => fetcher<Commentaire>("/commentaires/", {
  method: "POST",
  body: JSON.stringify(data),
});
export const updateCommentaire = (id: number, data: any) => fetcher<Commentaire>(`/commentaires/${id}/`, {
  method: "PATCH",
  body: JSON.stringify(data),
});
export const deleteCommentaire = (id: number) => fetcher<void>(`/commentaires/${id}/`, {
  method: "DELETE",
});
