import { Heart, Award, Users } from "lucide-react";

export const About = () => {
  return (
    <section id="apropos" className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Notre Mission
          </h2>
          <p className="text-lg text-muted-foreground">
            Depuis des années, nous nous engageons à sélectionner et fournir les meilleurs
            poulets frais à nos clients. Notre passion pour la qualité guide chacune de nos décisions.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-card p-8 rounded-xl shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-glow)] transition-all">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
              <Heart className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-3">
              Sélection Rigoureuse
            </h3>
            <p className="text-muted-foreground">
              Nous choisissons nos fournisseurs avec soin pour garantir
              des produits de qualité supérieure.
            </p>
          </div>

          <div className="bg-card p-8 rounded-xl shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-glow)] transition-all">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
              <Award className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-3">
              Qualité Premium
            </h3>
            <p className="text-muted-foreground">
              Chaque poulet est sélectionné avec soin pour garantir une qualité
              exceptionnelle.
            </p>
          </div>

          <div className="bg-card p-8 rounded-xl shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-glow)] transition-all">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
              <Users className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-3">
              Service Client
            </h3>
            <p className="text-muted-foreground">
              Notre équipe est à votre écoute pour répondre à toutes vos
              questions et besoins.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
