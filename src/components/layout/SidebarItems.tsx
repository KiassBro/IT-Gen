
import { 
  LayoutDashboard, 
  Users, 
  Receipt, 
  Home,
  FileText,
  Newspaper,
  MessageSquare,
  Settings,
  FileQuestion
} from "lucide-react";
import { UserRole } from "@/types/api";

export interface SidebarItem {
  title: string;
  href: string;
  icon: React.ElementType;
  roles?: UserRole[];
}

export const sidebarItems: SidebarItem[] = [
  {
    title: "Tableau de bord",
    href: "/dashboard",
    icon: LayoutDashboard,
    roles: ["PDG", "GESTIONNAIRE", "MEMBRE"],
  },
  {
    title: "Utilisateurs",
    href: "/users",
    icon: Users,
    roles: ["PDG", "GESTIONNAIRE"],
  },
  {
    title: "Cotisations",
    href: "/cotisations",
    icon: Receipt,
    roles: ["PDG", "GESTIONNAIRE", "MEMBRE"],
  },
  {
    title: "Allocations",
    href: "/allocations",
    icon: Home,
    roles: ["PDG", "GESTIONNAIRE", "MEMBRE"],
  },
  {
    title: "Actualités",
    href: "/actualites",
    icon: Newspaper,
    roles: ["PDG", "GESTIONNAIRE", "MEMBRE"],
  },
  {
    title: "Commentaires",
    href: "/commentaires",
    icon: MessageSquare,
    roles: ["PDG", "GESTIONNAIRE"],
  },
  {
    title: "Documentation",
    href: "/documentation",
    icon: FileQuestion,
    roles: ["PDG", "GESTIONNAIRE", "MEMBRE"],
  },
  {
    title: "Profil",
    href: "/profile",
    icon: Settings,
    roles: ["PDG", "GESTIONNAIRE", "MEMBRE"],
  },
];
