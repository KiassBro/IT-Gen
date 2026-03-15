
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import { getActualites } from "@/services/api";
import { Loader2, PenSquare, FilePlus } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { fr } from "date-fns/locale";
import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

const Actualites = () => {
  const { user } = useAuth();
  const isPDG = user?.role === "PDG";

  const {
    data: actualites,
    isLoading,
  } = useQuery({
    queryKey: ["actualites"],
    queryFn: () => getActualites(),
  });

  if (isLoading) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Actualités</h1>
          <p className="text-muted-foreground">
            Consultez les dernières nouvelles de la communauté
          </p>
        </div>
        {isPDG && (
          <Link to="/actualites/create">
            <Button>
              <FilePlus className="mr-2 h-4 w-4" /> Nouvelle actualité
            </Button>
          </Link>
        )}
      </div>

      {actualites && actualites.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {actualites.map((actualite: any) => (
            <Card key={actualite.id} className="overflow-hidden">
              <CardHeader className="space-y-1">
                <div className="flex items-center justify-between">
                  <CardTitle className="line-clamp-1">{actualite.titre}</CardTitle>
                  {isPDG && (
                    <Link to={`/actualites/${actualite.id}/edit`}>
                      <Button variant="ghost" size="icon">
                        <PenSquare className="h-4 w-4" />
                        <span className="sr-only">Modifier</span>
                      </Button>
                    </Link>
                  )}
                </div>
                <CardDescription>
                  Publié {formatDistanceToNow(new Date(actualite.date_publication), {
                    addSuffix: true,
                    locale: fr,
                  })}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="line-clamp-3 text-sm text-muted-foreground">
                  {actualite.contenu}
                </p>
                <div className="flex justify-between">
                  <Link
                    to={`/actualites/${actualite.id}`}
                    className="text-sm text-primary hover:underline"
                  >
                    Lire plus
                  </Link>
                  <span className="text-xs text-muted-foreground">
                    Par {actualite.auteur?.nom || "Admin"}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="flex h-64 flex-col items-center justify-center rounded-lg border bg-background">
          <p className="mb-4 text-lg text-muted-foreground">
            Aucune actualité disponible
          </p>
          {isPDG && (
            <Link to="/actualites/create">
              <Button>
                <FilePlus className="mr-2 h-4 w-4" /> Créer une actualité
              </Button>
            </Link>
          )}
        </div>
      )}
    </div>
  );
};

export default Actualites;
