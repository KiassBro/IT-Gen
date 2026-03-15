import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { getAllocations, createAllocation, updateAllocation, deleteAllocation } from "@/services/api";
import { AllocationMaison, User } from "@/types/api";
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
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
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

const Allocations = () => {
  const [allocations, setAllocations] = useState<AllocationMaison[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedAllocation, setSelectedAllocation] = useState<AllocationMaison | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const { user } = useAuth();

  // Form state
  const [formData, setFormData] = useState({
    user_id: "",
    montant: "",
    description: "",
  });
  
  // Check if user is a manager or PDG
  const canManageAllocations = user?.role === "PDG" || user?.role === "GESTIONNAIRE";

  const fetchAllocations = async () => {
    setIsLoading(true);
    try {
      const data = await getAllocations();
      setAllocations(data);
      
      // Extract unique users from allocations for the select dropdown
      const uniqueUsers = Array.from(
        new Map(data.map(item => item.user ? [item.user.id, item.user] : [0, null])).values()
      ).filter(Boolean) as User[];
      
      setUsers(uniqueUsers);
    } catch (error) {
      console.error("Erreur lors du chargement des allocations:", error);
      toast.error("Impossible de charger les allocations");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAllocations();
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
      const allocationData = {
        user_id: parseInt(formData.user_id),
        montant: parseFloat(formData.montant),
        description: formData.description,
        date: new Date().toISOString(),
      };
      
      if (selectedAllocation) {
        // Update existing allocation
        await updateAllocation(selectedAllocation.id, allocationData);
        toast.success("Allocation mise à jour avec succès");
      } else {
        // Create new allocation
        await createAllocation(allocationData);
        toast.success("Allocation créée avec succès");
      }
      
      // Refresh allocations list
      fetchAllocations();
      
      // Reset form and close dialog
      setFormData({ user_id: "", montant: "", description: "" });
      setSelectedAllocation(null);
      setDialogOpen(false);
    } catch (error) {
      console.error("Erreur lors de l'enregistrement de l'allocation:", error);
      toast.error("Impossible d'enregistrer l'allocation");
    }
  };

  const handleEdit = (allocation: AllocationMaison) => {
    setSelectedAllocation(allocation);
    setFormData({
      user_id: allocation.user_id.toString(),
      montant: allocation.montant.toString(),
      description: allocation.description,
    });
    setDialogOpen(true);
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteAllocation(id);
      toast.success("Allocation supprimée avec succès");
      fetchAllocations();
    } catch (error) {
      console.error("Erreur lors de la suppression de l'allocation:", error);
      toast.error("Impossible de supprimer l'allocation");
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
          <h1 className="text-3xl font-bold">Allocations Maison</h1>
          <p className="text-muted-foreground">
            Gérez les allocations maison des membres
          </p>
        </div>
        {canManageAllocations && (
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={() => {
                setSelectedAllocation(null);
                setFormData({ user_id: "", montant: "", description: "" });
              }}>
                <Plus className="mr-2 h-4 w-4" /> Nouvelle allocation
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle>
                  {selectedAllocation ? "Modifier l'allocation" : "Créer une allocation"}
                </DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="user_id">Bénéficiaire</Label>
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
                    {selectedAllocation ? "Mettre à jour" : "Créer"}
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
              <TableCaption>Liste des allocations maison</TableCaption>
              <TableHeader>
                <TableRow>
                  <TableHead>Bénéficiaire</TableHead>
                  <TableHead>Montant</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Date</TableHead>
                  {canManageAllocations && <TableHead className="text-right">Actions</TableHead>}
                </TableRow>
              </TableHeader>
              <TableBody>
                {allocations.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={canManageAllocations ? 5 : 4} className="text-center">
                      Aucune allocation trouvée
                    </TableCell>
                  </TableRow>
                ) : (
                  allocations.map((allocation) => (
                    <TableRow key={allocation.id}>
                      <TableCell>{allocation.user?.nom}</TableCell>
                      <TableCell className="currency">{allocation.montant.toFixed(2)} Ar</TableCell>
                      <TableCell>{allocation.description}</TableCell>
                      <TableCell>{formatDate(allocation.date)}</TableCell>
                      {canManageAllocations && (
                        <TableCell className="text-right">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleEdit(allocation)}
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
                                <AlertDialogTitle>Supprimer l'allocation</AlertDialogTitle>
                                <AlertDialogDescription>
                                  Êtes-vous sûr de vouloir supprimer cette allocation ? Cette action est irréversible.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Annuler</AlertDialogCancel>
                                <AlertDialogAction onClick={() => handleDelete(allocation.id)}>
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

export default Allocations;
