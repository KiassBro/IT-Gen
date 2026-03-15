
import React from "react";
import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  PDFDownloadLink,
  Image,
} from "@react-pdf/renderer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileDown } from "lucide-react";

// Create styles for PDF
const styles = StyleSheet.create({
  page: {
    flexDirection: "column",
    backgroundColor: "#fff",
    padding: 30,
  },
  header: {
    marginBottom: 20,
    borderBottom: 1,
    borderBottomColor: "#eee",
    paddingBottom: 10,
  },
  title: {
    fontSize: 24,
    textAlign: "center",
    color: "#3b82f6", // Blue color
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 14,
    textAlign: "center",
    color: "#6b7280",
  },
  section: {
    margin: 10,
    padding: 10,
    flexGrow: 1,
  },
  sectionTitle: {
    fontSize: 16,
    color: "#10b981", // Green color
    marginBottom: 8,
  },
  text: {
    fontSize: 12,
    color: "#333",
    marginBottom: 6,
    lineHeight: 1.5,
  },
  list: {
    paddingLeft: 10,
  },
  listItem: {
    fontSize: 12,
    marginBottom: 3,
  },
  footer: {
    position: "absolute",
    bottom: 30,
    left: 30,
    right: 30,
    textAlign: "center",
    fontSize: 10,
    color: "#9ca3af",
  },
});

// Create Document Component
const ItGenDocs = () => (
  <Document>
    <Page size="A4" style={styles.page}>
      <View style={styles.header}>
        <Text style={styles.title}>ItGen - Documentation</Text>
        <Text style={styles.subtitle}>
          Plateforme de gestion communautaire - Version 1.0
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>1. Présentation de l'application</Text>
        <Text style={styles.text}>
          ItGen est une application web conçue pour gérer une communauté, facilitant
          la gestion des membres, des cotisations, des allocations, et la 
          communication entre les membres à travers des actualités et des commentaires.
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>2. Fonctionnalités principales</Text>
        
        <Text style={styles.listItem}>• Gestion des utilisateurs (PDG, Gestionnaire, Membre)</Text>
        <Text style={styles.listItem}>• Gestion des cotisations mensuelles</Text>
        <Text style={styles.listItem}>• Gestion des allocations maison</Text>
        <Text style={styles.listItem}>• Publication d'actualités et commentaires</Text>
        <Text style={styles.listItem}>• Tableau de bord avec résumé des activités</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>3. Rôles et permissions</Text>
        
        <Text style={styles.text}>PDG:</Text>
        <Text style={styles.listItem}>• Accès complet à toutes les fonctionnalités</Text>
        <Text style={styles.listItem}>• Gestion des utilisateurs</Text>
        <Text style={styles.listItem}>• Publication d'actualités</Text>
        
        <Text style={styles.text}>Gestionnaire:</Text>
        <Text style={styles.listItem}>• Gestion des cotisations</Text>
        <Text style={styles.listItem}>• Gestion des allocations</Text>
        
        <Text style={styles.text}>Membre:</Text>
        <Text style={styles.listItem}>• Consultation des actualités</Text>
        <Text style={styles.listItem}>• Ajout de commentaires</Text>
        <Text style={styles.listItem}>• Consultation de son historique personnel</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>4. Informations techniques</Text>
        <Text style={styles.text}>
          Cette application est développée avec les technologies suivantes:
        </Text>
        <Text style={styles.listItem}>• React et TypeScript</Text>
        <Text style={styles.listItem}>• Tailwind CSS pour le style</Text>
        <Text style={styles.listItem}>• Shadcn UI pour les composants</Text>
        <Text style={styles.listItem}>• React Query pour la gestion d'état</Text>
      </View>

      <View style={styles.footer}>
        <Text>© 2024 ItGen - Tous droits réservés</Text>
        <Text>Documentation générée le {new Date().toLocaleDateString()}</Text>
      </View>
    </Page>
  </Document>
);

const Documentation = () => {
  const fileName = `ItGen-Documentation-${new Date().toLocaleDateString()}.pdf`;

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-blue-500 mb-2">Documentation</h1>
        <p className="text-muted-foreground">
          Consultez la documentation de la plateforme ItGen
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="hover-scale">
          <CardHeader className="bg-gradient-to-r from-blue-500 to-green-500 text-white rounded-t-lg">
            <CardTitle>Télécharger la documentation</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <p className="mb-6 text-muted-foreground">
              Obtenez une documentation complète au format PDF contenant toutes les
              informations sur l'utilisation de la plateforme ItGen.
            </p>
            <PDFDownloadLink
              document={<ItGenDocs />}
              fileName={fileName}
              className="w-full"
            >
              {({ loading }) => (
                <Button className="w-full bg-blue-500 hover:bg-blue-600 group">
                  {loading ? "Génération..." : "Télécharger le PDF"}
                  <FileDown className="ml-2 h-4 w-4 group-hover:animate-bounce" />
                </Button>
              )}
            </PDFDownloadLink>
          </CardContent>
        </Card>

        <Card className="hover-scale">
          <CardHeader className="bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-t-lg">
            <CardTitle>Guide rapide</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-green-600">Se connecter</h3>
                <p className="text-sm text-muted-foreground">
                  Utilisez votre adresse e-mail (@itgen.com) et votre mot de passe.
                </p>
              </div>
              
              <div>
                <h3 className="font-semibold text-green-600">Tableau de bord</h3>
                <p className="text-sm text-muted-foreground">
                  Consultez un résumé des activités récentes et des statistiques.
                </p>
              </div>
              
              <div>
                <h3 className="font-semibold text-green-600">Cotisations et allocations</h3>
                <p className="text-sm text-muted-foreground">
                  Gérez les cotisations et allocations des membres (Ar).
                </p>
              </div>
              
              <div>
                <h3 className="font-semibold text-green-600">Actualités</h3>
                <p className="text-sm text-muted-foreground">
                  Publiez et consultez les dernières nouvelles de la communauté.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="p-6 border-l-4 border-blue-500 animate-fade-in">
        <h2 className="text-xl font-semibold mb-4">Comptes de démonstration</h2>
        <div className="grid gap-4 md:grid-cols-3">
          <div className="p-4 bg-blue-50 rounded-lg">
            <h3 className="font-bold text-blue-700">PDG</h3>
            <p className="text-sm">Email: pdg@itgen.com</p>
            <p className="text-sm">Mot de passe: pdg123</p>
          </div>
          <div className="p-4 bg-green-50 rounded-lg">
            <h3 className="font-bold text-green-700">Gestionnaire</h3>
            <p className="text-sm">Email: gestionnaire@itgen.com</p>
            <p className="text-sm">Mot de passe: gestion123</p>
          </div>
          <div className="p-4 bg-gray-50 rounded-lg">
            <h3 className="font-bold text-gray-700">Membre</h3>
            <p className="text-sm">Email: membre@itgen.com</p>
            <p className="text-sm">Mot de passe: membre123</p>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Documentation;
