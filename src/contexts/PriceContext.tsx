import React, { createContext, useState, useEffect, useMemo, ReactNode } from "react";

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  image: string;
}

interface PriceContextType {
  products: Product[];
  updatePrice: (id: string, price: number) => void;
  getPrice: (id: string) => number;
  addProduct: (product: Product) => void;
  removeProduct: (id: string) => void;
  updateProduct: (id: string, product: Partial<Product>) => void;
  resetPrices: () => void;
}

export const PriceContext = createContext<PriceContextType | undefined>(undefined);

const DEFAULT_PRODUCTS: Product[] = [
  {
    id: "whole-chicken",
    title: "Poulet Entier",
    description: "Poulet entier frais, parfait pour vos rôtis et repas en famille.",
    price: 12.99,
    image: "whole-chicken",
  },
  {
    id: "chicken-cuts",
    title: "Découpes Variées",
    description: "Cuisses, pilons, ailes - toutes nos découpes sont disponibles fraîches.",
    price: 9.99,
    image: "chicken-cuts",
  },
  {
    id: "chicken-breast",
    title: "Filets de Poulet",
    description: "Filets de poulet tendres et juteux, idéaux pour une cuisine rapide.",
    price: 14.99,
    image: "chicken-breast",
  },
  {
    id: "pilon",
    title: "Pilon de poulet",
    description: "Filets de poulet tendres et juteux, idéaux pour une cuisine rapide.",
    price: 8.99,
    image: "pilon",
  },
];

const STORAGE_KEY = "mon-poulet-frais-products";

export const PriceProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(DEFAULT_PRODUCTS);
  const [isLoaded, setIsLoaded] = useState(false);

  // Charger les produits depuis localStorage
  useEffect(() => {
    const storedProducts = localStorage.getItem(STORAGE_KEY);
    if (storedProducts) {
      try {
        setProducts(JSON.parse(storedProducts));
      } catch (error) {
        console.error("Erreur lors du chargement des produits:", error);
      }
    }
    setIsLoaded(true);
  }, []);

  // Sauvegarder les produits dans localStorage
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
    }
  }, [products, isLoaded]);

  const updatePrice = (id: string, price: number) => {
    setProducts((prevProducts) =>
      prevProducts.map((p) => (p.id === id ? { ...p, price } : p))
    );
  };

  const getPrice = (id: string) => {
    const product = products.find((p) => p.id === id);
    return product?.price || 0;
  };

  const addProduct = (product: Product) => {
    // Vérifier que l'ID n'existe pas déjà
    if (!products.find((p) => p.id === product.id)) {
      setProducts((prevProducts) => [...prevProducts, product]);
    }
  };

  const removeProduct = (id: string) => {
    setProducts((prevProducts) => prevProducts.filter((p) => p.id !== id));
  };

  const updateProduct = (id: string, updatedFields: Partial<Product>) => {
    setProducts((prevProducts) =>
      prevProducts.map((p) => (p.id === id ? { ...p, ...updatedFields } : p))
    );
  };

  const resetPrices = () => {
    setProducts(DEFAULT_PRODUCTS);
  };

  const value = useMemo(
    () => ({
      products,
      updatePrice,
      getPrice,
      addProduct,
      removeProduct,
      updateProduct,
      resetPrices,
    }),
    [products, updatePrice, getPrice, addProduct, removeProduct, updateProduct, resetPrices]
  );

  return (
    <PriceContext.Provider value={value}>
      {children}
    </PriceContext.Provider>
  );
};
