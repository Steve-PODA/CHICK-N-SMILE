import { Link } from "react-router-dom";

export const Footer = () => {
  return (
    <footer className="bg-foreground text-background py-8">
      <div className="container mx-auto px-4">
        <div className="text-center mb-4">
          <p className="text-background/80">
            © {new Date().getFullYear()} CHIK'N SMILE. Tous droits réservés.
          </p>
        </div>
        <div className="text-center">
          <Link
            to="/admin"
            className="text-background/40 hover:text-background/60 transition-colors text-xs underline"
          >
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
};
