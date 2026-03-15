
import { cn } from "@/lib/utils";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import {
  Home,
  Users,
  DollarSign,
  FileText,
  MessageCircle,
  Home as HouseIcon,
} from "lucide-react";

interface SidebarProps {
  isOpen: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen }) => {
  const { user } = useAuth();
  const location = useLocation();
  
  const isPDG = user?.role === "PDG";
  const isGestionnaire = user?.role === "GESTIONNAIRE";

  const navItems = [
    {
      name: "Tableau de bord",
      href: "/",
      icon: <Home className="h-5 w-5" />,
      active: location.pathname === "/",
      roles: ["PDG", "GESTIONNAIRE", "MEMBRE"],
    },
    {
      name: "Utilisateurs",
      href: "/users",
      icon: <Users className="h-5 w-5" />,
      active: location.pathname.startsWith("/users"),
      roles: ["PDG"],
    },
    {
      name: "Cotisations",
      href: "/cotisations",
      icon: <DollarSign className="h-5 w-5" />,
      active: location.pathname.startsWith("/cotisations"),
      roles: ["PDG", "GESTIONNAIRE", "MEMBRE"],
    },
    {
      name: "Allocations",
      href: "/allocations",
      icon: <HouseIcon className="h-5 w-5" />,
      active: location.pathname.startsWith("/allocations"),
      roles: ["PDG", "GESTIONNAIRE", "MEMBRE"],
    },
    {
      name: "Actualités",
      href: "/actualites",
      icon: <FileText className="h-5 w-5" />,
      active: location.pathname.startsWith("/actualites"),
      roles: ["PDG", "GESTIONNAIRE", "MEMBRE"],
    },
  ];

  const filteredNavItems = navItems.filter((item) => {
    return item.roles.includes(user?.role || "");
  });

  return (
    <aside
      className={cn(
        "fixed inset-y-0 left-0 z-20 flex w-64 flex-col border-r bg-background transition-transform md:translate-x-0 shadow-md",
        {
          "translate-x-0": isOpen,
          "-translate-x-full": !isOpen,
        }
      )}
    >
      <div className="flex h-16 items-center border-b px-4">
        <Link to="/" className="flex items-center gap-2">
          <span className="text-xl font-bold gradient-text">ItGen</span>
        </Link>
      </div>
      <nav className="flex flex-1 flex-col p-4">
        <ul className="space-y-2">
          {filteredNavItems.map((item, index) => (
            <li key={item.href} className="animate-slide-in" style={{ animationDelay: `${index * 0.1}s` }}>
              <Link
                to={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                  {
                    "bg-gradient-to-r from-primary to-secondary text-primary-foreground": item.active,
                    "text-muted-foreground hover:bg-accent hover:text-accent-foreground":
                      !item.active,
                  }
                )}
              >
                {item.icon}
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="border-t p-4">
        <div className="flex items-center gap-3">
          <div className="flex-1 text-sm">
            <p className="text-muted-foreground">
              © {new Date().getFullYear()} ItGen
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
