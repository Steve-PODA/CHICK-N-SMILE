import { useState } from "react";
import { usePrice } from "@/hooks/usePrice";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, RotateCcw, Trash2, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";

export const Admin = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [password, setPassword] = useState("");
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [newProduct, setNewProduct] = useState({
    id: "",
    title: "",
    description: "",
    price: "",
    image: "whole-chicken",
  });
  const { products, updatePrice, addProduct, removeProduct, resetPrices } = usePrice();
  const navigate = useNavigate();

  const ADMIN_PASSWORD = "Psteve444@***"; // À changer pour la production

  const handleLogin = () => {
    if (password === ADMIN_PASSWORD) {
      setIsLoggedIn(true);
      setPassword("");
    } else {
      alert("Mot de passe incorrect!");
      setPassword("");
    }
  };

  const handlePriceChange = (id: string, newPrice: string) => {
    const price = parseFloat(newPrice);
    if (!isNaN(price) && price >= 0) {
      updatePrice(id, price);
    }
  };

  const handleAddProduct = () => {
    if (!newProduct.id || !newProduct.title || !newProduct.description || !newProduct.price) {
      alert("Veuillez remplir tous les champs");
      return;
    }

    const price = parseFloat(newProduct.price);
    if (isNaN(price) || price < 0) {
      alert("Le prix doit être un nombre positif");
      return;
    }

    addProduct({
      id: newProduct.id,
      title: newProduct.title,
      description: newProduct.description,
      price: price,
      image: newProduct.image,
    });

    setNewProduct({
      id: "",
      title: "",
      description: "",
      price: "",
      image: "whole-chicken",
    });
    setShowAddProduct(false);
    alert("Produit ajouté avec succès!");
  };

  const handleRemoveProduct = (id: string) => {
    if (window.confirm(`Êtes-vous sûr de vouloir supprimer ce produit?`)) {
      removeProduct(id);
    }
  };

  const handleReset = () => {
    if (window.confirm("Êtes-vous sûr de vouloir réinitialiser les produits par défaut?")) {
      resetPrices();
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="w-full max-w-md mx-4">
          <CardHeader>
            <CardTitle>Accès Administration</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">
                Mot de passe
              </label>
              <Input
                type="password"
                placeholder="Entrez le mot de passe"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleLogin()}
              />
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => navigate("/")}
              >
                Retour
              </Button>
              <Button className="flex-1" onClick={handleLogin}>
                Connexion
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="flex items-center gap-4 mb-8">
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate("/")}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Retour au site
          </Button>
          <h1 className="text-4xl font-bold text-foreground">Administration</h1>
        </div>

        <div className="grid gap-6">
          {/* Gestion des Produits */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Gestion des Produits</CardTitle>
              <Button
                size="sm"
                onClick={() => setShowAddProduct(!showAddProduct)}
              >
                <Plus className="h-4 w-4 mr-2" />
                Ajouter un produit
              </Button>
            </CardHeader>
            <CardContent className="space-y-6">
              {showAddProduct && (
                <div className="border border-border rounded-lg p-4 space-y-4 bg-muted/50">
                  <h3 className="font-semibold text-foreground">Nouveau Produit</h3>
                  <div className="grid gap-4">
                    <div>
                      <label className="text-sm font-medium text-foreground mb-1 block">
                        ID du produit (unique)
                      </label>
                      <Input
                        placeholder="ex: poulet-fermier"
                        value={newProduct.id}
                        onChange={(e) => setNewProduct({ ...newProduct, id: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground mb-1 block">
                        Titre
                      </label>
                      <Input
                        placeholder="ex: Poulet Fermier"
                        value={newProduct.title}
                        onChange={(e) => setNewProduct({ ...newProduct, title: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground mb-1 block">
                        Description
                      </label>
                      <Input
                        placeholder="Description du produit"
                        value={newProduct.description}
                        onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground mb-1 block">
                        Prix (FCFA)
                      </label>
                      <Input
                        type="number"
                        min="0"
                        step="0.01"
                        placeholder="0.00"
                        value={newProduct.price}
                        onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground mb-1 block">
                        Image (ID)
                      </label>
                      <select
                        value={newProduct.image}
                        onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
                        className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground"
                      >
                        <option value="whole-chicken">Poulet Entier</option>
                        <option value="chicken-cuts">Découpes Variées</option>
                        <option value="chicken-breast">Filets de Poulet</option>
                        <option value="pilon">Pilon</option>
                      </select>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      className="flex-1"
                      onClick={() => setShowAddProduct(false)}
                    >
                      Annuler
                    </Button>
                    <Button
                      className="flex-1"
                      onClick={handleAddProduct}
                    >
                      Ajouter le produit
                    </Button>
                  </div>
                </div>
              )}

              {/* Liste des produits */}
              <div className="space-y-4">
                {products.map((product) => (
                  <div
                    key={product.id}
                    className="border border-border rounded-lg p-4 space-y-3"
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex-grow">
                        <h4 className="font-semibold text-foreground">{product.title}</h4>
                        <p className="text-sm text-muted-foreground mb-3">{product.description}</p>
                        <div className="flex gap-4 items-center">
                          <div>
                            <label className="text-xs font-medium text-muted-foreground">
                              Prix
                            </label>
                            <div className="flex gap-2 mt-1">
                              <div className="flex-1 relative">
                                <Input
                                  type="number"
                                  min="0"
                                  step="0.01"
                                  value={product.price}
                                  onChange={(e) => handlePriceChange(product.id, e.target.value)}
                                  className="pr-8"
                                />
                                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                                  FCFA
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => handleRemoveProduct(product.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-border pt-6">
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={handleReset}
                >
                  <RotateCcw className="h-4 w-4 mr-2" />
                  Réinitialiser les produits par défaut
                </Button>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-blue-800">
                  <strong>Info:</strong> Les modifications sont automatiquement sauvegardées et synchronisées sur le site.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
