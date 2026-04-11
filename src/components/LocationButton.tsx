import { LocateFixed } from "lucide-react";
import { useState } from "react";

interface LocationButtonProps {
  onLocate: (lat: number, lng: number) => void;
}

const LocationButton = ({ onLocate }: LocationButtonProps) => {
  const [loading, setLoading] = useState(false);

  const handleClick = () => {
    if (!navigator.geolocation) return;
    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        onLocate(pos.coords.latitude, pos.coords.longitude);
        setLoading(false);
      },
      () => setLoading(false),
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  return (
    <button
      onClick={handleClick}
      className="absolute bottom-28 right-4 z-[1000] glass-strong w-11 h-11 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-200 active:scale-95"
      aria-label="My Location"
    >
      <LocateFixed className={`h-5 w-5 text-foreground ${loading ? "animate-pulse" : ""}`} />
    </button>
  );
};

export default LocationButton;
