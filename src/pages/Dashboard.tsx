
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useAuth } from "@/contexts/AuthContext";
import { useQuery } from "@tanstack/react-query";
import { getActualites, getCotisations, getAllocations } from "@/services/api";
import { Loader2, User, DollarSign, Home, FileText } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { fr } from "date-fns/locale";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const Dashboard = () => {
  const { user } = useAuth();

  const {
    data: actualites,
    isLoading: isLoadingActualites,
  } = useQuery({
    queryKey: ["actualites"],
    queryFn: () => getActualites(),
  });

  const {
    data: cotisations,
    isLoading: isLoadingCotisations,
  } = useQuery({
    queryKey: ["cotisations"],
    queryFn: () => getCotisations(),
  });

  const {
    data: allocations,
    isLoading: isLoadingAllocations,
  } = useQuery({
    queryKey: ["allocations"],
    queryFn: () => getAllocations(),
  });

  if (isLoadingActualites || isLoadingCotisations || isLoadingAllocations) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Tableau de bord</h1>
        <p className="text-muted-foreground">
          Bienvenue, {user?.nom}. Voici un aperçu de vos activités.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <div className="space-y-1">
              <CardTitle className="text-sm font-medium">
                Utilisateurs
              </CardTitle>
              <CardDescription>Total des membres</CardDescription>
            </div>
            <User className="h-5 w-5 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">24</div>
            <p className="text-xs text-muted-foreground">
              +2 ce mois
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <div className="space-y-1">
              <CardTitle className="text-sm font-medium">
                Cotisations
              </CardTitle>
              <CardDescription>Total perçu</CardDescription>
            </div>
            <DollarSign className="h-5 w-5 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {cotisations
                ? <span className="currency">{cotisations.reduce(
                    (acc: number, curr: any) => acc + curr.montant,
                    0
                  )}</span>
                : <span className="currency">0</span>}
            </div>
            <p className="text-xs text-muted-foreground">
              {cotisations?.length || 0} cotisations
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <div className="space-y-1">
              <CardTitle className="text-sm font-medium">
                Allocations
              </CardTitle>
              <CardDescription>Total distribué</CardDescription>
            </div>
            <Home className="h-5 w-5 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {allocations
                ? <span className="currency">{allocations.reduce(
                    (acc: number, curr: any) => acc + curr.montant,
                    0
                  )}</span>
                : <span className="currency">0</span>}
            </div>
            <p className="text-xs text-muted-foreground">
              {allocations?.length || 0} allocations
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <div className="space-y-1">
              <CardTitle className="text-sm font-medium">
                Actualités
              </CardTitle>
              <CardDescription>Publications</CardDescription>
            </div>
            <FileText className="h-5 w-5 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{actualites?.length || 0}</div>
            <p className="text-xs text-muted-foreground">
              Dernière il y a {actualites && actualites.length > 0
                ? formatDistanceToNow(new Date(actualites[0].date_publication), {
                    addSuffix: true,
                    locale: fr,
                  })
                : "N/A"}
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Dernières actualités</CardTitle>
              <CardDescription>
                Les dernières nouvelles de la communauté
              </CardDescription>
            </div>
            <Link to="/actualites">
              <Button variant="outline" size="sm">
                Voir tout
              </Button>
            </Link>
          </CardHeader>
          <CardContent className="space-y-4">
            {actualites && actualites.length > 0 ? (
              actualites.slice(0, 3).map((actualite: any) => (
                <div
                  key={actualite.id}
                  className="flex flex-col space-y-1 rounded-lg border p-3"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-medium">{actualite.titre}</h3>
                    <span className="text-xs text-muted-foreground">
                      {formatDistanceToNow(
                        new Date(actualite.date_publication),
                        { addSuffix: true, locale: fr }
                      )}
                    </span>
                  </div>
                  <p className="line-clamp-2 text-sm text-muted-foreground">
                    {actualite.contenu}
                  </p>
                  <Link
                    to={`/actualites/${actualite.id}`}
                    className="text-sm text-primary hover:underline"
                  >
                    Lire plus
                  </Link>
                </div>
              ))
            ) : (
              <p className="text-center text-muted-foreground">
                Aucune actualité disponible
              </p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Activités récentes</CardTitle>
            <CardDescription>
              Dernières activités sur la plateforme
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-4">
              {cotisations && cotisations.length > 0 ? (
                cotisations
                  .slice(0, 3)
                  .map((cotisation: any) => (
                    <div
                      key={cotisation.id}
                      className="flex items-center gap-4 rounded-lg border p-3"
                    >
                      <DollarSign className="h-8 w-8 rounded-full bg-primary/10 p-1.5 text-primary" />
                      <div className="flex-1 space-y-1">
                        <p className="text-sm font-medium">
                          Nouvelle cotisation
                        </p>
                        <p className="text-xs text-muted-foreground">
                          <span className="currency">{cotisation.montant}</span> - {cotisation.description}
                        </p>
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {formatDistanceToNow(new Date(cotisation.date), {
                          addSuffix: true,
                          locale: fr,
                        })}
                      </div>
                    </div>
                  ))
              ) : (
                <p className="text-center text-muted-foreground">
                  Aucune activité récente
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
