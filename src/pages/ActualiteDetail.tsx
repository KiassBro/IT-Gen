
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getActualite, getCommentaires, createCommentaire, deleteCommentaire } from "@/services/api";
import { Loader2, Trash2, Send } from "lucide-react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { useAuth } from "@/contexts/AuthContext";
import { useState } from "react";
import { toast } from "sonner";

const ActualiteDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [comment, setComment] = useState("");

  const {
    data: actualite,
    isLoading: isLoadingActualite,
  } = useQuery({
    queryKey: ["actualite", id],
    queryFn: () => getActualite(Number(id)),
  });

  const {
    data: commentaires,
    isLoading: isLoadingCommentaires,
  } = useQuery({
    queryKey: ["commentaires", id],
    queryFn: async () => {
      const allComments = await getCommentaires();
      return allComments.filter((c: any) => c.actualite_id === Number(id));
    },
  });

  const createCommentMutation = useMutation({
    mutationFn: createCommentaire,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["commentaires", id] });
      setComment("");
      toast.success("Commentaire ajouté avec succès");
    },
    onError: (error) => {
      toast.error("Erreur lors de l'ajout du commentaire");
    },
  });

  const deleteCommentMutation = useMutation({
    mutationFn: deleteCommentaire,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["commentaires", id] });
      toast.success("Commentaire supprimé avec succès");
    },
    onError: (error) => {
      toast.error("Erreur lors de la suppression du commentaire");
    },
  });

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) return;

    createCommentMutation.mutate({
      actualite_id: Number(id),
      auteur_id: user?.id,
      contenu: comment,
      date_commentaire: new Date().toISOString(),
    });
  };

  const handleDeleteComment = (commentId: number) => {
    deleteCommentMutation.mutate(commentId);
  };

  if (isLoadingActualite || isLoadingCommentaires) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!actualite) {
    return (
      <div className="text-center">
        <h1 className="text-2xl font-bold">Actualité non trouvée</h1>
        <Link to="/actualites">
          <Button className="mt-4">Retour aux actualités</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between">
        <Link to="/actualites">
          <Button variant="outline">Retour aux actualités</Button>
        </Link>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-2xl">{actualite.titre}</CardTitle>
            {user?.role === "PDG" && (
              <div className="flex gap-2">
                <Link to={`/actualites/${actualite.id}/edit`}>
                  <Button variant="outline" size="sm">
                    Modifier
                  </Button>
                </Link>
              </div>
            )}
          </div>
          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
            <span>
              Publié le{" "}
              {format(new Date(actualite.date_publication), "PPP", {
                locale: fr,
              })}
            </span>
            <span>Par {actualite.auteur?.nom || "Admin"}</span>
          </div>
        </CardHeader>
        <CardContent>
          <div className="prose max-w-none">
            <p className="whitespace-pre-line">{actualite.contenu}</p>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <h2 className="text-xl font-bold">Commentaires</h2>
        <Card>
          <CardContent className="pt-6">
            <form onSubmit={handleAddComment} className="space-y-4">
              <Textarea
                placeholder="Ajouter un commentaire..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="min-h-24"
              />
              <div className="flex justify-end">
                <Button
                  type="submit"
                  disabled={createCommentMutation.isPending || !comment.trim()}
                >
                  {createCommentMutation.isPending ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <Send className="mr-2 h-4 w-4" />
                  )}
                  Commenter
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {commentaires && commentaires.length > 0 ? (
          <div className="space-y-4">
            {commentaires.map((commentaire: any) => (
              <Card key={commentaire.id}>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">
                        {commentaire.auteur?.nom || "Utilisateur"}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {format(
                          new Date(commentaire.date_commentaire),
                          "PPp",
                          { locale: fr }
                        )}
                      </p>
                    </div>
                    {(user?.id === commentaire.auteur_id ||
                      user?.role === "PDG") && (
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDeleteComment(commentaire.id)}
                        disabled={deleteCommentMutation.isPending}
                      >
                        {deleteCommentMutation.isPending ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <Trash2 className="h-4 w-4 text-destructive" />
                        )}
                        <span className="sr-only">Supprimer</span>
                      </Button>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm">{commentaire.contenu}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="rounded-lg border bg-card p-6 text-center">
            <p className="text-muted-foreground">
              Aucun commentaire pour le moment. Soyez le premier à commenter!
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ActualiteDetail;
