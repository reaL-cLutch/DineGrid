import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { Restaurant } from "@/data/restaurants";

import mcdonaldsLogo from "@/assets/restaurant-logos/mcdonalds.png";
import pizzahutLogo from "@/assets/restaurant-logos/pizzahut.png";
import dominosLogo from "@/assets/restaurant-logos/dominos.png";
import burgerkingLogo from "@/assets/restaurant-logos/burgerking.png";
import kfcLogo from "@/assets/restaurant-logos/kfc.png";
import subwayLogo from "@/assets/restaurant-logos/subway.png";
import tacobellLogo from "@/assets/restaurant-logos/tacobell.png";
import belgianwaffleLogo from "@/assets/restaurant-logos/belgianwaffle.png";
import starbucksLogo from "@/assets/restaurant-logos/starbucks.png";
import chaipointLogo from "@/assets/restaurant-logos/chaipoint.png";
import mtrLogo from "@/assets/restaurant-logos/mtr.png";
import meghanaLogo from "@/assets/restaurant-logos/meghana.png";
import trufflesLogo from "@/assets/restaurant-logos/truffles.png";
import empireLogo from "@/assets/restaurant-logos/empire.png";
import vidyarthibhavanLogo from "@/assets/restaurant-logos/vidyarthibhavan.png";

const DEFAULT_CENTER: L.LatLngTuple = [12.9516, 77.6186];

const logoMap: Record<string, string> = {
  "McDonald's": mcdonaldsLogo,
  "Pizza Hut": pizzahutLogo,
  "Domino's Pizza": dominosLogo,
  "Burger King": burgerkingLogo,
  "KFC": kfcLogo,
  "Subway": subwayLogo,
  "Taco Bell": tacobellLogo,
  "The Belgian Waffle Co.": belgianwaffleLogo,
  "Starbucks": starbucksLogo,
  "Chai Point": chaipointLogo,
  "MTR (Mavalli Tiffin Rooms)": mtrLogo,
  "Meghana Foods": meghanaLogo,
  "Truffles": trufflesLogo,
  "Empire Restaurant": empireLogo,
  "Vidyarthi Bhavan": vidyarthibhavanLogo,
};

function getInitials(name: string): string {
  return name.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();
}

function createCustomIcon(restaurant: Restaurant): L.DivIcon {
  const logo = logoMap[restaurant.name];
  const inner = logo
    ? `<img src="${logo}" alt="${restaurant.name}" style="width:28px;height:28px;object-fit:contain;border-radius:50%;" />`
    : `<span style="font-size:11px;font-weight:800;color:white;font-family:'Space Grotesk',system-ui,sans-serif;">${getInitials(restaurant.name)}</span>`;
  const bg = logo ? "white" : restaurant.color;
  return L.divIcon({
    html: `<div class="restaurant-marker" style="background:${bg};border-color:${restaurant.color};">${inner}</div>`,
    className: "",
    iconSize: [38, 38],
    iconAnchor: [19, 19],
    popupAnchor: [0, -22],
  });
}

function createPopupContent(restaurant: Restaurant, onOrder: () => void): HTMLDivElement {
  const wrapper = document.createElement("div");
  wrapper.style.minWidth = "220px";
  const header = document.createElement("div");
  header.style.padding = "16px 16px 8px";

  const titleRow = document.createElement("div");
  titleRow.style.display = "flex";
  titleRow.style.alignItems = "center";
  titleRow.style.gap = "8px";
  titleRow.style.marginBottom = "4px";

  const title = document.createElement("h3");
  title.textContent = restaurant.name;
  title.style.cssText = "margin:0;font-size:16px;font-weight:700;line-height:1.2;color:hsl(var(--foreground))";
  titleRow.append(title);

  const meta = document.createElement("div");
  meta.style.cssText = "display:flex;align-items:center;gap:12px;font-size:12px;color:hsl(var(--muted-foreground));margin-top:4px";
  const rating = document.createElement("span");
  rating.textContent = `★ ${restaurant.rating}`;
  rating.style.cssText = "padding:2px 8px;border-radius:999px;background:hsl(var(--accent) / 0.8);color:hsl(var(--accent-foreground));font-weight:700;font-size:11px";
  const delivery = document.createElement("span");
  delivery.textContent = restaurant.deliveryTime;
  meta.append(rating, delivery);

  const cuisineWrap = document.createElement("div");
  cuisineWrap.style.cssText = "display:flex;flex-wrap:wrap;gap:4px;margin-top:8px";
  restaurant.cuisine.forEach((item) => {
    const chip = document.createElement("span");
    chip.textContent = item;
    chip.style.cssText = "padding:2px 8px;border-radius:999px;background:hsl(var(--muted));color:hsl(var(--muted-foreground));font-size:10px;font-weight:500";
    cuisineWrap.appendChild(chip);
  });

  header.append(titleRow, meta, cuisineWrap);

  const footer = document.createElement("div");
  footer.style.padding = "8px 16px 16px";
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = "Order Now";
  button.onclick = onOrder;
  button.style.cssText = "width:100%;border:0;border-radius:12px;padding:10px 14px;background:hsl(var(--primary));color:hsl(var(--primary-foreground));font-size:14px;font-weight:700;cursor:pointer";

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
    const map = L.map(containerRef.current, { zoomControl: false, attributionControl: true }).setView(DEFAULT_CENTER, 13);
    L.tileLayer("https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map);
    const markersLayer = L.layerGroup().addTo(map);
    map.on("movestart", () => map.closePopup());
    map.on("zoomstart", () => map.closePopup());
    map.on("drag", () => map.closePopup());
    mapRef.current = map;
    markersLayerRef.current = markersLayer;
    return () => { markersLayer.clearLayers(); map.remove(); mapRef.current = null; markersLayerRef.current = null; };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    const markersLayer = markersLayerRef.current;
    if (!map || !markersLayer) return;
    markersLayer.clearLayers();
    restaurants.forEach((restaurant) => {
      const marker = L.marker([restaurant.lat, restaurant.lng], { icon: createCustomIcon(restaurant) });
      marker.bindPopup(createPopupContent(restaurant, () => onOrder(restaurant)));
      marker.addTo(markersLayer);
    });
  }, [restaurants, onOrder]);

  useEffect(() => {
    if (flyTo && mapRef.current) mapRef.current.flyTo(flyTo, 16, { duration: 1.2 });
  }, [flyTo]);

  return <div ref={containerRef} className="w-full h-full" />;
};

export default RestaurantMap;
