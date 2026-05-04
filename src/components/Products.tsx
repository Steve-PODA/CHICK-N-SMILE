import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { usePrice } from "@/hooks/usePrice";
import wholeChickenImg from "@/assets/product-whole-chicken.jpg";
import chickenCutsImg from "@/assets/product-chicken-cuts.jpg";
import chickenBreastImg from "@/assets/product-chicken-breast.jpg";
import pilonImg from "@/assets/Pilon.jpg";

// Mapping des images
const imageMap: Record<string, string> = {
  "whole-chicken": wholeChickenImg,
  "chicken-cuts": chickenCutsImg,
  "chicken-breast": chickenBreastImg,
  "pilon": pilonImg,
};

export const Products = () => {
  const { addItem } = useCart();
  const { products } = usePrice();

  const handleAddToCart = (product: typeof products[0]) => {
    addItem({
      id: product.id,
      title: product.title,
      price: product.price,
      image: imageMap[product.image] || "",
    });
  };

  return (
    <section id="produits" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Nos Produits
          </h2>
          <p className="text-lg text-muted-foreground">
            Découvrez notre gamme complète de poulets frais et de découpes de
            qualité premium.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {products.map((product) => (
            <Card
              key={product.id}
              className="overflow-hidden hover:shadow-[var(--shadow-glow)] transition-all border-border flex flex-col"
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={imageMap[product.image] || ""}
                  alt={product.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardContent className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {product.title}
                </h3>
                <p className="text-muted-foreground mb-4 flex-grow">{product.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-primary">
                    {product.price.toFixed(2)} FCFA
                  </span>
                  <Button
                    onClick={() => handleAddToCart(product)}
                    size="sm"
                    className="gap-2"
                  >
                    <ShoppingCart className="h-4 w-4" />
                    Ajouter
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
