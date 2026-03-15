
import { AuthTokens, User } from "@/types/api";
import { toast } from "sonner";
import { fakeUsers, fakePasswords, fakeTokens, simulateNetworkDelay } from "@/data/fakeData";

// Garde l'URL d'API pour maintenir la compatibilité avec le code futur
const API_BASE_URL = "http://127.0.0.1:8000/api";

export const login = async (email: string, password: string): Promise<User | null> => {
  try {
    // Simuler un délai réseau
    await simulateNetworkDelay();
    
    // Vérifier si l'utilisateur existe
    const user = fakeUsers.find(u => u.email === email);
    
    // Vérifier le mot de passe
    const isValidPassword = user && fakePasswords[email] === password;
    
    if (!user || !isValidPassword) {
      throw new Error("Email ou mot de passe incorrect");
    }
    
    // Générer des tokens fictifs
    const tokens = fakeTokens.generateTokens(user.id);
    localStorage.setItem("authTokens", JSON.stringify(tokens));
    localStorage.setItem("currentUser", JSON.stringify(user));
    
    return user;
  } catch (error) {
    console.error("Login error:", error);
    toast.error("Échec de la connexion");
    return null;
  }
};

export const logout = async (): Promise<boolean> => {
  try {
    await simulateNetworkDelay(100, 300);
    localStorage.removeItem("authTokens");
    localStorage.removeItem("currentUser");
    return true;
  } catch (error) {
    console.error("Logout error:", error);
    localStorage.removeItem("authTokens");
    localStorage.removeItem("currentUser");
    return true;
  }
};

export const refreshToken = async (): Promise<string | null> => {
  try {
    await simulateNetworkDelay(100, 300);
    
    const currentUser = getCurrentUserSync();
    if (!currentUser) return null;
    
    // Générer un nouveau token d'accès
    const tokens = fakeTokens.generateTokens(currentUser.id);
    
    // Mettre à jour le localStorage
    const oldTokens = JSON.parse(localStorage.getItem("authTokens") || "{}");
    localStorage.setItem("authTokens", JSON.stringify({
      ...oldTokens,
      access: tokens.access,
    }));
    
    return tokens.access;
  } catch (error) {
    console.error("Token refresh error:", error);
    return null;
  }
};

// Fonction synchrone pour obtenir l'utilisateur actuel du localStorage
export const getCurrentUserSync = (): User | null => {
  const cachedUser = localStorage.getItem("currentUser");
  if (!cachedUser) return null;
  try {
    return JSON.parse(cachedUser);
  } catch (e) {
    return null;
  }
};

export const getCurrentUser = async (): Promise<User | null> => {
  try {
    await simulateNetworkDelay(100, 300);
    
    // Vérifier si l'utilisateur est dans le localStorage
    const currentUser = getCurrentUserSync();
    return currentUser;
  } catch (error) {
    console.error("Get current user error:", error);
    return null;
  }
};

export const changePassword = async (oldPassword: string, newPassword: string): Promise<boolean> => {
  try {
    await simulateNetworkDelay();
    
    const currentUser = getCurrentUserSync();
    if (!currentUser) return false;
    
    // Vérifier l'ancien mot de passe
    if (fakePasswords[currentUser.email] !== oldPassword) {
      throw new Error("Ancien mot de passe incorrect");
    }
    
    // "Changer" le mot de passe (dans un vrai système, cela modifierait la base de données)
    // Note: Cette modification ne persistera pas entre les rafraîchissements de page
    // car nous ne modifions que la variable en mémoire
    fakePasswords[currentUser.email] = newPassword;
    
    return true;
  } catch (error) {
    console.error("Change password error:", error);
    toast.error(error instanceof Error ? error.message : "Échec du changement de mot de passe");
    return false;
  }
};

export const isAuthenticated = (): boolean => {
  return !!localStorage.getItem("authTokens");
};

export const getAuthHeader = async (): Promise<HeadersInit> => {
  await simulateNetworkDelay(50, 150);
  
  const tokens = JSON.parse(localStorage.getItem("authTokens") || "{}");
  
  if (!tokens.access) {
    throw new Error("Non authentifié");
  }
  
  return {
    Authorization: `Bearer ${tokens.access}`,
    "Content-Type": "application/json",
  };
};
