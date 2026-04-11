import { useState, useMemo } from "react";
import { X, Star, Clock, Plus, Minus, ShoppingCart, Check, ChevronRight } from "lucide-react";
import { Restaurant, MenuItem } from "@/data/restaurants";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface CartItem {
  item: MenuItem;
  qty: number;
}

interface OrderPanelProps {
  restaurant: Restaurant;
  onClose: () => void;
}

const OrderPanel = ({ restaurant, onClose }: OrderPanelProps) => {
  const [cart, setCart] = useState<Map<string, CartItem>>(new Map());
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [addedId, setAddedId] = useState<string | null>(null);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const categories = useMemo(() => {
    const cats = new Set(restaurant.menu.map((m) => m.category));
    return ["All", ...Array.from(cats)];
  }, [restaurant.menu]);

  const filteredMenu = activeCategory === "All"
    ? restaurant.menu
    : restaurant.menu.filter((m) => m.category === activeCategory);

  const recommended = restaurant.menu.filter((m) => m.isRecommended);

  const addToCart = (item: MenuItem) => {
    setCart((prev) => {
      const next = new Map(prev);
      const existing = next.get(item.id);
      next.set(item.id, { item, qty: existing ? existing.qty + 1 : 1 });
      return next;
    });
    setAddedId(item.id);
    setTimeout(() => setAddedId(null), 400);
  };

  const removeFromCart = (itemId: string) => {
    setCart((prev) => {
      const next = new Map(prev);
      const existing = next.get(itemId);
      if (existing && existing.qty > 1) {
        next.set(itemId, { ...existing, qty: existing.qty - 1 });
      } else {
        next.delete(itemId);
      }
      return next;
    });
  };

  const totalItems = Array.from(cart.values()).reduce((s, c) => s + c.qty, 0);
  const totalPrice = Array.from(cart.values()).reduce((s, c) => s + c.item.price * c.qty, 0);

  const handlePlaceOrder = () => {
    setOrderPlaced(true);
    setTimeout(() => {
      setOrderPlaced(false);
      setCart(new Map());
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-[2000] flex">
      {/* Backdrop */}
      <div className="flex-1 bg-black/40 backdrop-blur-sm" onClick={onClose} />

      {/* Panel */}
      <div className="w-full max-w-md bg-background shadow-2xl flex flex-col animate-slide-in-right overflow-hidden">
        {/* Header */}
        <div className="relative p-5 pb-4 border-b border-border"
          style={{ background: `linear-gradient(135deg, ${restaurant.color}22 0%, transparent 100%)` }}
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full hover:bg-muted/80 transition-all duration-200 active:scale-90"
          >
            <X className="h-5 w-5 text-muted-foreground" />
          </button>
          <div className="flex items-center gap-3">
            <span className="text-4xl">{restaurant.icon}</span>
            <div>
              <h2 className="text-xl font-bold text-foreground">{restaurant.name}</h2>
              <div className="flex items-center gap-3 mt-1">
                <span className="flex items-center gap-1 text-sm font-semibold">
                  <Star className="h-4 w-4 fill-secondary text-secondary" />
                  {restaurant.rating}
                </span>
                <span className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Clock className="h-3 w-3" />
                  {restaurant.deliveryTime}
                </span>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-1.5 mt-3">
            {restaurant.cuisine.map((c) => (
              <Badge key={c} variant="secondary" className="text-[11px] font-medium">{c}</Badge>
            ))}
          </div>
        </div>

        {/* Category tabs */}
        <div className="flex gap-1.5 px-4 py-3 overflow-x-auto border-b border-border scrollbar-hide">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 active:scale-95 ${
                activeCategory === cat
                  ? "bg-primary text-primary-foreground shadow-md"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2 stagger-children">
          {/* Recommended section */}
          {activeCategory === "All" && recommended.length > 0 && (
            <div className="mb-4">
              <h3 className="text-xs font-bold text-primary uppercase tracking-wider mb-2 flex items-center gap-1">
                <Star className="h-3 w-3 fill-primary" /> Recommended
              </h3>
              <div className="space-y-2">
                {recommended.map((item) => (
                  <MenuItemCard
                    key={item.id + "-rec"}
                    item={item}
                    qty={cart.get(item.id)?.qty || 0}
                    onAdd={() => addToCart(item)}
                    onRemove={() => removeFromCart(item.id)}
                    isAdded={addedId === item.id}
                  />
                ))}
              </div>
              <div className="border-b border-border mt-4 mb-2" />
            </div>
          )}

          {filteredMenu.map((item) => (
            <MenuItemCard
              key={item.id}
              item={item}
              qty={cart.get(item.id)?.qty || 0}
              onAdd={() => addToCart(item)}
              onRemove={() => removeFromCart(item.id)}
              isAdded={addedId === item.id}
            />
          ))}
        </div>

        {/* Cart footer */}
        {totalItems > 0 && (
          <div className="border-t border-border p-4 bg-card">
            {orderPlaced ? (
              <div className="flex items-center justify-center gap-2 py-3 text-accent font-semibold animate-scale-in">
                <Check className="h-5 w-5" />
                Order placed successfully!
              </div>
            ) : (
              <button
                onClick={handlePlaceOrder}
                className="w-full flex items-center justify-between bg-primary text-primary-foreground rounded-xl px-5 py-3.5 font-semibold transition-all duration-200 hover:opacity-90 active:scale-[0.98] ripple-effect"
              >
                <span className="flex items-center gap-2">
                  <ShoppingCart className="h-5 w-5" />
                  {totalItems} item{totalItems > 1 ? "s" : ""}
                </span>
                <span className="flex items-center gap-1">
                  ₹{totalPrice}
                  <ChevronRight className="h-4 w-4" />
                </span>
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

// Individual menu item card
function MenuItemCard({
  item,
  qty,
  onAdd,
  onRemove,
  isAdded,
}: {
  item: MenuItem;
  qty: number;
  onAdd: () => void;
  onRemove: () => void;
  isAdded: boolean;
}) {
  return (
    <div className="flex items-start gap-3 p-3 rounded-xl bg-card border border-border/50 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 group">
      {/* Veg/Non-veg indicator */}
      <div className="mt-1 shrink-0">
        <div
          className={`w-4 h-4 border-2 rounded-sm flex items-center justify-center ${
            item.isVeg ? "border-accent" : "border-primary"
          }`}
        >
          <div
            className={`w-2 h-2 rounded-full ${
              item.isVeg ? "bg-accent" : "bg-primary"
            }`}
          />
        </div>
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <h4 className="text-sm font-semibold text-foreground leading-tight">{item.name}</h4>
        <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">{item.description}</p>
        <p className="text-sm font-bold text-foreground mt-1">₹{item.price}</p>
      </div>

      {/* Add/qty controls */}
      <div className="shrink-0">
        {qty === 0 ? (
          <button
            onClick={onAdd}
            className={`flex items-center gap-1 px-4 py-1.5 rounded-lg border-2 border-primary text-primary text-xs font-bold hover:bg-primary hover:text-primary-foreground transition-all duration-200 active:scale-90 ${
              isAdded ? "cart-pop bg-primary text-primary-foreground" : ""
            }`}
          >
            <Plus className="h-3.5 w-3.5" />
            ADD
          </button>
        ) : (
          <div className="flex items-center gap-1 bg-primary rounded-lg overflow-hidden">
            <button
              onClick={onRemove}
              className="p-1.5 text-primary-foreground hover:bg-white/20 transition-colors active:scale-90"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <span className={`text-sm font-bold text-primary-foreground w-6 text-center ${isAdded ? "cart-pop" : ""}`}>
              {qty}
            </span>
            <button
              onClick={onAdd}
              className="p-1.5 text-primary-foreground hover:bg-white/20 transition-colors active:scale-90"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default OrderPanel;
