import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { Restaurant } from "@/data/restaurants";

const DEFAULT_CENTER: L.LatLngTuple = [12.9516, 77.6186];

function createCustomIcon(emoji: string, color: string): L.DivIcon {
  return L.divIcon({
    html: `
      <div class="marker-dot" style="display:flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:50%;background:${color};box-shadow:0 2px 8px rgba(0,0,0,0.25);border:3px solid white;">
        <span style="font-size:16px;line-height:1;">${emoji}</span>
      </div>
    `,
    className: "",
    iconSize: [36, 36],
    iconAnchor: [18, 18],
    popupAnchor: [0, -20],
  });
}

function createPopupContent(restaurant: Restaurant, onOrder: () => void): HTMLDivElement {
  const wrapper = document.createElement("div");
  wrapper.style.minWidth = "220px";
  wrapper.style.padding = "0";

  const header = document.createElement("div");
  header.style.padding = "16px 16px 8px";

  const titleRow = document.createElement("div");
  titleRow.style.display = "flex";
  titleRow.style.alignItems = "center";
  titleRow.style.gap = "8px";
  titleRow.style.marginBottom = "4px";

  const icon = document.createElement("span");
  icon.textContent = restaurant.icon;
  icon.style.fontSize = "20px";

  const title = document.createElement("h3");
  title.textContent = restaurant.name;
  title.style.margin = "0";
  title.style.fontSize = "16px";
  title.style.fontWeight = "700";
  title.style.lineHeight = "1.2";
  title.style.color = "hsl(var(--foreground))";

  titleRow.append(icon, title);

  const meta = document.createElement("div");
  meta.style.display = "flex";
  meta.style.alignItems = "center";
  meta.style.gap = "12px";
  meta.style.fontSize = "12px";
  meta.style.color = "hsl(var(--muted-foreground))";
  meta.style.marginTop = "4px";

  const rating = document.createElement("span");
  rating.textContent = `★ ${restaurant.rating}`;
  rating.style.padding = "2px 8px";
  rating.style.borderRadius = "999px";
  rating.style.background = "hsl(var(--accent) / 0.8)";
  rating.style.color = "hsl(var(--accent-foreground))";
  rating.style.fontWeight = "700";
  rating.style.fontSize = "11px";

  const delivery = document.createElement("span");
  delivery.textContent = restaurant.deliveryTime;

  meta.append(rating, delivery);

  const cuisineWrap = document.createElement("div");
  cuisineWrap.style.display = "flex";
  cuisineWrap.style.flexWrap = "wrap";
  cuisineWrap.style.gap = "4px";
  cuisineWrap.style.marginTop = "8px";

  restaurant.cuisine.forEach((item) => {
    const chip = document.createElement("span");
    chip.textContent = item;
    chip.style.padding = "2px 8px";
    chip.style.borderRadius = "999px";
    chip.style.background = "hsl(var(--muted))";
    chip.style.color = "hsl(var(--muted-foreground))";
    chip.style.fontSize = "10px";
    chip.style.fontWeight = "500";
    cuisineWrap.appendChild(chip);
  });

  header.append(titleRow, meta, cuisineWrap);

  const footer = document.createElement("div");
  footer.style.padding = "8px 16px 16px";

  const button = document.createElement("button");
  button.type = "button";
  button.textContent = "Order Now";
  button.onclick = onOrder;
  button.style.width = "100%";
  button.style.border = "0";
  button.style.borderRadius = "12px";
  button.style.padding = "10px 14px";
  button.style.background = "hsl(var(--primary))";
  button.style.color = "hsl(var(--primary-foreground))";
  button.style.fontSize = "14px";
  button.style.fontWeight = "700";
  button.style.cursor = "pointer";

  footer.appendChild(button);
  wrapper.append(header, footer);

  return wrapper;
}

interface RestaurantMapProps {
  restaurants: Restaurant[];
  flyTo: [number, number] | null;
  onOrder: (restaurant: Restaurant) => void;
}

const RestaurantMap = ({ restaurants, flyTo, onOrder }: RestaurantMapProps) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      zoomControl: false,
      attributionControl: true,
    }).setView(DEFAULT_CENTER, 13);

    L.tileLayer("https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map);

    const markersLayer = L.layerGroup().addTo(map);

    map.on("movestart", () => map.closePopup());
    map.on("zoomstart", () => map.closePopup());

    mapRef.current = map;
    markersLayerRef.current = markersLayer;

    return () => {
      markersLayer.clearLayers();
      map.remove();
      mapRef.current = null;
      markersLayerRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    const markersLayer = markersLayerRef.current;
    if (!map || !markersLayer) return;

    markersLayer.clearLayers();

    restaurants.forEach((restaurant) => {
      const marker = L.marker([restaurant.lat, restaurant.lng], {
        icon: createCustomIcon(restaurant.icon, restaurant.color),
      });

      marker.bindPopup(createPopupContent(restaurant, () => onOrder(restaurant)));
      marker.addTo(markersLayer);
    });
  }, [restaurants, onOrder]);

  useEffect(() => {
    if (flyTo && mapRef.current) {
      mapRef.current.flyTo(flyTo, 16, { duration: 1.2 });
    }
  }, [flyTo]);

  return <div ref={containerRef} className="w-full h-full" />;
};

export default RestaurantMap;
