import { Check } from "lucide-react";

const qualities = [
  "100% frais, jamais congelé",
  "Sélection rigoureuse des fournisseurs",
  "Contrôle qualité strict",
  "Fraîcheur garantie",
  "Traçabilité complète",
  "Livraison rapide et réfrigérée",
];

export const Quality = () => {
  return (
    <section id="qualite" className="py-20 bg-primary/5">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Notre Engagement Qualité
          </h2>
          <p className="text-lg text-muted-foreground">
            Nous sommes fiers de vous offrir des produits qui respectent les
            plus hauts standards de qualité et de fraîcheur.
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <div className="grid md:grid-cols-2 gap-4">
            {qualities.map((quality, index) => (
              <div
                key={index}
                className="flex items-center gap-3 bg-card p-4 rounded-lg border border-border hover:border-primary transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                  <Check className="h-5 w-5 text-primary-foreground" />
                </div>
                <span className="text-foreground font-medium">{quality}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
