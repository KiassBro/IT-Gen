
import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { getCommentaires, createCommentaire, updateCommentaire, deleteCommentaire } from "@/services/api";
import { Commentaire } from "@/types/api";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { formatDistanceToNow } from "date-fns";
import { fr } from "date-fns/locale";
import { Loader2, MessageCircle, Pencil, Trash } from "lucide-react";
import { Link } from "react-router-dom";

const Commentaires = () => {
  const [commentaires, setCommentaires] = useState<Commentaire[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCommentaire, setSelectedCommentaire] = useState<Commentaire | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const { user } = useAuth();

  // Form state
  const [formData, setFormData] = useState({
    contenu: "",
  });

  const fetchCommentaires = async () => {
    setIsLoading(true);
    try {
      const data = await getCommentaires();
      setCommentaires(data);
    } catch (error) {
      console.error("Erreur lors du chargement des commentaires:", error);
      toast.error("Impossible de charger les commentaires");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCommentaires();
  }, []);

  const handleFormChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedCommentaire) {
      toast.error("Aucun commentaire sélectionné");
      return;
    }
    
    try {
      // Update comment
      await updateCommentaire(selectedCommentaire.id, {
        contenu: formData.contenu,
      });
      
      toast.success("Commentaire mis à jour avec succès");
      
      // Refresh comments list
      fetchCommentaires();
      
      // Reset form and close dialog
      setFormData({ contenu: "" });
      setSelectedCommentaire(null);
      setDialogOpen(false);
    } catch (error) {
      console.error("Erreur lors de la mise à jour du commentaire:", error);
      toast.error("Impossible de mettre à jour le commentaire");
    }
  };

  const handleEdit = (commentaire: Commentaire) => {
    setSelectedCommentaire(commentaire);
    setFormData({
      contenu: commentaire.contenu,
    });
    setDialogOpen(true);
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteCommentaire(id);
      toast.success("Commentaire supprimé avec succès");
      fetchCommentaires();
    } catch (error) {
      console.error("Erreur lors de la suppression du commentaire:", error);
      toast.error("Impossible de supprimer le commentaire");
    }
  };

  const formatDate = (dateString: string) => {
    try {
      return formatDistanceToNow(new Date(dateString), { addSuffix: true, locale: fr });
    } catch (e) {
      return dateString;
    }
  };

  // Check if user can edit/delete the comment
  const canManageComment = (commentaire: Commentaire) => {
    return user?.role === "PDG" || commentaire.auteur_id === user?.id;
  };

  return (
    <div className="container mx-auto py-6 animate-fade-in">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold gradient-text">Commentaires</h1>
          <p className="text-muted-foreground">
            Liste des commentaires sur les actualités
          </p>
        </div>
      </div>

      <Card className="overflow-hidden shadow-lg card-hover">
        <CardContent className="p-0">
          {isLoading ? (
            <div className="flex justify-center items-center h-64">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : (
            <Table>
              <TableCaption>Liste des commentaires</TableCaption>
              <TableHeader className="bg-gradient-to-r from-primary/10 to-secondary/10">
                <TableRow>
                  <TableHead>Auteur</TableHead>
                  <TableHead>Contenu</TableHead>
                  <TableHead>Actualité</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {commentaires.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center">
                      Aucun commentaire trouvé
                    </TableCell>
                  </TableRow>
                ) : (
                  commentaires.map((commentaire, index) => (
                    <TableRow 
                      key={commentaire.id} 
                      className="animate-slide-in hover:bg-accent/50 transition-colors"
                      style={{ animationDelay: `${index * 0.05}s` }}
                    >
                      <TableCell>{commentaire.auteur?.nom}</TableCell>
                      <TableCell className="max-w-xs truncate">{commentaire.contenu}</TableCell>
                      <TableCell>
                        <Link to={`/actualites/${commentaire.actualite_id}`} className="text-primary hover:underline relative group">
                          <span>Voir l'actualité</span>
                          <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
                        </Link>
                      </TableCell>
                      <TableCell>{formatDate(commentaire.date_commentaire)}</TableCell>
                      <TableCell className="text-right">
                        {canManageComment(commentaire) && (
                          <>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleEdit(commentaire)}
                              className="hover:bg-primary/20 transition-colors"
                            >
                              <Pencil className="h-4 w-4" />
                            </Button>
                            <AlertDialog>
                              <AlertDialogTrigger asChild>
                                <Button 
                                  variant="ghost" 
                                  size="icon"
                                  className="hover:bg-destructive/20 transition-colors"
                                >
                                  <Trash className="h-4 w-4" />
                                </Button>
                              </AlertDialogTrigger>
                              <AlertDialogContent className="bg-gradient-to-br from-background to-accent/20 backdrop-blur-sm border border-accent">
                                <AlertDialogHeader>
                                  <AlertDialogTitle>Supprimer le commentaire</AlertDialogTitle>
                                  <AlertDialogDescription>
                                    Êtes-vous sûr de vouloir supprimer ce commentaire ? Cette action est irréversible.
                                  </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                  <AlertDialogCancel>Annuler</AlertDialogCancel>
                                  <AlertDialogAction 
                                    onClick={() => handleDelete(commentaire.id)}
                                    className="bg-destructive hover:bg-destructive/90"
                                  >
                                    Supprimer
                                  </AlertDialogAction>
                                </AlertDialogFooter>
                              </AlertDialogContent>
                            </AlertDialog>
                          </>
                        )}
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-[500px] bg-gradient-to-br from-background to-accent/10 backdrop-blur-sm">
          <DialogHeader>
            <DialogTitle className="gradient-text">Modifier le commentaire</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="contenu">Contenu</Label>
              <Textarea
                id="contenu"
                name="contenu"
                value={formData.contenu}
                onChange={handleFormChange}
                required
                rows={5}
                className="border-primary/20 focus:border-primary focus:ring-2 focus:ring-primary/30 transition-all"
              />
            </div>
            <div className="flex justify-end space-x-2 pt-4">
              <Button 
                type="button" 
                variant="outline" 
                onClick={() => setDialogOpen(false)}
                className="border-primary/20 hover:bg-primary/10"
              >
                Annuler
              </Button>
              <Button 
                type="submit"
                className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 transition-opacity"
              >
                Mettre à jour
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Commentaires;
