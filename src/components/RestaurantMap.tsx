import { useEffect, useRef } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { Clock, ShoppingBag } from "lucide-react";
import { Restaurant } from "@/data/restaurants";

// Fix default icon path issue
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});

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

interface FlyToProps {
  center: [number, number] | null;
}

function FlyToMarker({ center }: FlyToProps) {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.flyTo(center, 16, { duration: 1.2 });
    }
  }, [center, map]);
  return null;
}

// Close popups on scroll/zoom
function ClosePopupOnMove() {
  const map = useMap();
  useEffect(() => {
    const close = () => map.closePopup();
    map.on("movestart", close);
    map.on("zoomstart", close);
    return () => {
      map.off("movestart", close);
      map.off("zoomstart", close);
    };
  }, [map]);
  return null;
}

interface RestaurantMapProps {
  restaurants: Restaurant[];
  flyTo: [number, number] | null;
  onOrder: (restaurant: Restaurant) => void;
}

const RestaurantMap = ({ restaurants, flyTo, onOrder }: RestaurantMapProps) => {
  return (
    <MapContainer
      center={[12.9516, 77.6186]}
      zoom={13}
      className="w-full h-full"
      zoomControl={false}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
      />
      <FlyToMarker center={flyTo} />
      <ClosePopupOnMove />
      {restaurants.map((r) => (
        <Marker
          key={r.id}
          position={[r.lat, r.lng]}
          icon={createCustomIcon(r.icon, r.color)}
        >
          <Popup>
            <div className="p-0 min-w-[220px]">
              <div className="p-4 pb-2">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xl">{r.icon}</span>
                  <h3 className="font-bold text-base text-foreground leading-tight">{r.name}</h3>
                </div>
                <div className="flex items-center gap-3 text-xs text-muted-foreground mt-1">
                  <span className="flex items-center gap-1 bg-accent/80 text-accent-foreground px-2 py-0.5 rounded-full font-semibold text-[11px]">
                    ★ {r.rating}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {r.deliveryTime}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1 mt-2">
                  {r.cuisine.map((c) => (
                    <span key={c} className="px-2 py-0.5 rounded-full bg-muted text-muted-foreground text-[10px] font-medium">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
              <div className="px-4 pb-4 pt-2">
                <button
                  onClick={() => onOrder(r)}
                  className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground rounded-xl py-2.5 text-sm font-semibold hover:opacity-90 transition-all duration-200 active:scale-95 ripple-effect"
                >
                  <ShoppingBag className="h-4 w-4" />
                  Order Now
                </button>
              </div>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
};

export default RestaurantMap;
