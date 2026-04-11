import { useState, useRef, useEffect } from "react";
import { Search, X, MapPin, Star } from "lucide-react";
import { Restaurant } from "@/data/restaurants";

interface GlassSearchBarProps {
  restaurants: Restaurant[];
  onSelectRestaurant: (restaurant: Restaurant) => void;
}

const GlassSearchBar = ({ restaurants, onSelectRestaurant }: GlassSearchBarProps) => {
  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const filtered = query.trim()
    ? restaurants.filter(
        (r) =>
          r.name.toLowerCase().includes(query.toLowerCase()) ||
          r.cuisine.some((c) => c.toLowerCase().includes(query.toLowerCase()))
      )
    : [];

  // Deduplicate by name for dropdown
  const uniqueResults = filtered.reduce<Restaurant[]>((acc, r) => {
    if (!acc.find((a) => a.name === r.name)) acc.push(r);
    return acc;
  }, []).slice(0, 8);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsFocused(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div ref={containerRef} className="absolute top-4 left-1/2 -translate-x-1/2 z-[1000] w-[90%] max-w-md">
      {/* Search input */}
      <div
        className={`glass-strong flex items-center gap-3 px-4 py-3 rounded-2xl shadow-lg transition-all duration-300 ${
          isFocused ? "shadow-xl ring-2 ring-primary/30 scale-[1.02]" : "shadow-md"
        }`}
      >
        <Search className="h-5 w-5 text-muted-foreground shrink-0" />
        <input
          ref={inputRef}
          type="text"
          placeholder="Search restaurants or cuisines..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          className="flex-1 bg-transparent text-sm font-medium text-foreground placeholder:text-muted-foreground outline-none"
        />
        {query && (
          <button
            onClick={() => { setQuery(""); inputRef.current?.focus(); }}
            className="p-1 rounded-full hover:bg-muted/50 transition-colors"
          >
            <X className="h-4 w-4 text-muted-foreground" />
          </button>
        )}
      </div>

      {/* Results dropdown */}
      {isFocused && uniqueResults.length > 0 && (
        <div className="glass-strong mt-2 rounded-2xl shadow-xl overflow-hidden stagger-children">
          {uniqueResults.map((r) => (
            <button
              key={r.id}
              onClick={() => {
                onSelectRestaurant(r);
                setQuery("");
                setIsFocused(false);
              }}
              className="w-full flex items-center gap-3 px-4 py-3 hover:bg-primary/5 transition-all duration-200 text-left group"
            >
              <span className="text-2xl group-hover:scale-110 transition-transform duration-200">{r.icon}</span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-foreground truncate">{r.name}</p>
                <p className="text-xs text-muted-foreground truncate">{r.cuisine.join(", ")}</p>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <Star className="h-3 w-3 fill-secondary text-secondary" />
                <span className="text-xs font-semibold text-foreground">{r.rating}</span>
              </div>
            </button>
          ))}
        </div>
      )}

      {isFocused && query.trim() && uniqueResults.length === 0 && (
        <div className="glass-strong mt-2 rounded-2xl shadow-xl p-6 text-center">
          <MapPin className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
          <p className="text-sm text-muted-foreground">No restaurants found</p>
        </div>
      )}
    </div>
  );
};

export default GlassSearchBar;
