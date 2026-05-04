import { useCart } from "@/hooks/useCart";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Trash2, Plus, Minus } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";

interface CartModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CartModal = ({ isOpen, onClose }: CartModalProps) => {
  const { items, removeItem, updateQuantity, totalPrice, clearCart } = useCart();
  const { toast } = useToast();

  const handleCheckout = () => {
    if (items.length === 0) return;

    // Créer le message de commande
    const orderDetails = items
      .map((item) => `${item.title} x${item.quantity} - ${(item.price * item.quantity).toFixed(2)}€`)
      .join("\n");

    const message = `Bonjour! Je souhaite passer une commande:\n\n${orderDetails}\n\nTotal: ${totalPrice.toFixed(2)}€`;

    // Numéro WhatsApp (73 30 55 20 - numéro Burkina Faso)
    const phoneNumber = "22673305520"; // Format international: +226 73 30 55 20

    // Encoder le message pour l'URL
    const encodedMessage = encodeURIComponent(message);

    // Créer le lien WhatsApp
    const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

    // Afficher confirmation et rediriger
    toast({
      title: "Redirection vers WhatsApp...",
      description: "Vous allez être redirigé pour finaliser votre commande",
    });

    // Petit délai pour voir le toast avant redirection
    setTimeout(() => {
      window.open(whatsappLink, "_blank");
      clearCart();
      onClose();
    }, 500);
  };


  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Mon Panier</DialogTitle>
        </DialogHeader>

        {items.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-muted-foreground mb-4">Votre panier est vide</p>
            <Button onClick={onClose} variant="outline">
              Continuer vos achats
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {items.map((item) => (
              <Card key={item.id} className="border-border">
                <CardContent className="p-4 flex gap-4">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-24 h-24 object-cover rounded"
                  />
                  <div className="flex-grow">
                    <h3 className="font-semibold text-foreground mb-1">
                      {item.title}
                    </h3>
                    <p className="text-primary font-bold mb-3">
                      {item.price.toFixed(2)}€
                    </p>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      >
                        <Minus className="h-4 w-4" />
                      </Button>
                      <span className="w-8 text-center font-semibold">
                        {item.quantity}
                      </span>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-foreground mb-4">
                      {(item.price * item.quantity).toFixed(2)}€
                    </p>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => removeItem(item.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}

            <div className="border-t border-border pt-4 mt-6">
              <div className="flex justify-between items-center mb-6">
                <span className="text-xl font-bold text-foreground">Total:</span>
                <span className="text-2xl font-bold text-primary">
                  {totalPrice.toFixed(2)}€
                </span>
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={clearCart}
                  variant="outline"
                  className="flex-1"
                >
                  Vider le panier
                </Button>
                <Button 
                  onClick={handleCheckout}
                  className="flex-1"
                >
                  Passer la commande
                </Button>
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};
