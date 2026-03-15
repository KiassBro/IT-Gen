import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { getCotisations, createCotisation, updateCotisation, deleteCotisation } from "@/services/api";
import { Cotisation, User } from "@/types/api";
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
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { formatDistanceToNow } from "date-fns";
import { fr } from "date-fns/locale";
import { Loader2, Plus, Pencil, Trash } from "lucide-react";

const Cotisations = () => {
  const [cotisations, setCotisations] = useState<Cotisation[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCotisation, setSelectedCotisation] = useState<Cotisation | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const { user } = useAuth();

  // Form state
  const [formData, setFormData] = useState({
    user_id: "",
    montant: "",
    description: "",
  });
  
  // Check if user is a manager or PDG
  const canManageCotisations = user?.role === "PDG" || user?.role === "GESTIONNAIRE";

  const fetchCotisations = async () => {
    setIsLoading(true);
    try {
      const data = await getCotisations();
      setCotisations(data);
      
      // Extract unique users from cotisations for the select dropdown
      const uniqueUsers = Array.from(
        new Map(data.map(item => item.user ? [item.user.id, item.user] : [0, null])).values()
      ).filter(Boolean) as User[];
      
      setUsers(uniqueUsers);
    } catch (error) {
      console.error("Erreur lors du chargement des cotisations:", error);
      toast.error("Impossible de charger les cotisations");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCotisations();
  }, []);

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (value: string, name: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const cotisationData = {
        user_id: parseInt(formData.user_id),
        montant: parseFloat(formData.montant),
        description: formData.description,
        date: new Date().toISOString(),
      };
      
      if (selectedCotisation) {
        // Update existing cotisation
        await updateCotisation(selectedCotisation.id, cotisationData);
        toast.success("Cotisation mise à jour avec succès");
      } else {
        // Create new cotisation
        await createCotisation(cotisationData);
        toast.success("Cotisation créée avec succès");
      }
      
      // Refresh cotisations list
      fetchCotisations();
      
      // Reset form and close dialog
      setFormData({ user_id: "", montant: "", description: "" });
      setSelectedCotisation(null);
      setDialogOpen(false);
    } catch (error) {
      console.error("Erreur lors de l'enregistrement de la cotisation:", error);
      toast.error("Impossible d'enregistrer la cotisation");
    }
  };

  const handleEdit = (cotisation: Cotisation) => {
    setSelectedCotisation(cotisation);
    setFormData({
      user_id: cotisation.user_id.toString(),
      montant: cotisation.montant.toString(),
      description: cotisation.description,
    });
    setDialogOpen(true);
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteCotisation(id);
      toast.success("Cotisation supprimée avec succès");
      fetchCotisations();
    } catch (error) {
      console.error("Erreur lors de la suppression de la cotisation:", error);
      toast.error("Impossible de supprimer la cotisation");
    }
  };

  const formatDate = (dateString: string) => {
    try {
      return formatDistanceToNow(new Date(dateString), { addSuffix: true, locale: fr });
    } catch (e) {
      return dateString;
    }
  };

  return (
    <div className="container mx-auto py-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold">Cotisations</h1>
          <p className="text-muted-foreground">
            Gérez les cotisations des membres
          </p>
        </div>
        {canManageCotisations && (
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={() => {
                setSelectedCotisation(null);
                setFormData({ user_id: "", montant: "", description: "" });
              }}>
                <Plus className="mr-2 h-4 w-4" /> Nouvelle cotisation
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle>
                  {selectedCotisation ? "Modifier la cotisation" : "Créer une cotisation"}
                </DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="user_id">Membre</Label>
                  <Select 
                    value={formData.user_id} 
                    onValueChange={(value) => handleSelectChange(value, "user_id")}
                    required
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionnez un membre" />
                    </SelectTrigger>
                    <SelectContent>
                      {users.map((user) => (
                        <SelectItem key={user.id} value={user.id.toString()}>
                          {user.nom} ({user.email})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="montant">Montant (Ar)</Label>
                  <Input
                    id="montant"
                    name="montant"
                    type="number"
                    step="0.01"
                    value={formData.montant}
                    onChange={handleFormChange}
                    required
                    min="0"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleFormChange}
                    required
                  />
                </div>
                <div className="flex justify-end space-x-2 pt-4">
                  <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                    Annuler
                  </Button>
                  <Button type="submit">
                    {selectedCotisation ? "Mettre à jour" : "Créer"}
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        )}
      </div>

      <Card>
        <CardContent className="p-0">
          {isLoading ? (
            <div className="flex justify-center items-center h-64">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : (
            <Table>
              <TableCaption>Liste des cotisations</TableCaption>
              <TableHeader>
                <TableRow>
                  <TableHead>Membre</TableHead>
                  <TableHead>Montant</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Date</TableHead>
                  {canManageCotisations && <TableHead className="text-right">Actions</TableHead>}
                </TableRow>
              </TableHeader>
              <TableBody>
                {cotisations.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={canManageCotisations ? 5 : 4} className="text-center">
                      Aucune cotisation trouvée
                    </TableCell>
                  </TableRow>
                ) : (
                  cotisations.map((cotisation) => (
                    <TableRow key={cotisation.id}>
                      <TableCell>{cotisation.user?.nom}</TableCell>
                      <TableCell className="currency">{cotisation.montant.toFixed(2)} AR</TableCell>
                      <TableCell>{cotisation.description}</TableCell>
                      <TableCell>{formatDate(cotisation.date)}</TableCell>
                      {canManageCotisations && (
                        <TableCell className="text-right">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleEdit(cotisation)}
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button variant="ghost" size="icon">
                                <Trash className="h-4 w-4" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>Supprimer la cotisation</AlertDialogTitle>
                                <AlertDialogDescription>
                                  Êtes-vous sûr de vouloir supprimer cette cotisation ? Cette action est irréversible.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Annuler</AlertDialogCancel>
                                <AlertDialogAction onClick={() => handleDelete(cotisation.id)}>
                                  Supprimer
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </TableCell>
                      )}
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default Cotisations;
