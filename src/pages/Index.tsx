import { useState, useCallback } from "react";
import SplashScreen from "@/components/SplashScreen";
import RestaurantMap from "@/components/RestaurantMap";
import GlassSearchBar from "@/components/GlassSearchBar";
import OrderPanel from "@/components/OrderPanel";
import DineGridLogo from "@/components/DineGridLogo";
import ProfileButton from "@/components/ProfileButton";
import LocationButton from "@/components/LocationButton";
import { restaurants, Restaurant } from "@/data/restaurants";

const Index = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [mapReady, setMapReady] = useState(false);
  const [flyTo, setFlyTo] = useState<[number, number] | null>(null);
  const [orderRestaurant, setOrderRestaurant] = useState<Restaurant | null>(null);

  const handleSplashComplete = useCallback(() => {
    setShowSplash(false);
    setTimeout(() => setMapReady(true), 100);
  }, []);

  const handleSelectRestaurant = useCallback((r: Restaurant) => {
    setFlyTo([r.lat, r.lng]);
  }, []);

  const handleOrder = useCallback((r: Restaurant) => {
    setOrderRestaurant(r);
  }, []);

  const handleLocate = useCallback((lat: number, lng: number) => {
    setFlyTo([lat, lng]);
  }, []);

  return (
    <div className="relative w-screen h-screen overflow-hidden">
      {showSplash && <SplashScreen onComplete={handleSplashComplete} />}

      <div className={`absolute inset-0 transition-all duration-1000 ${
        mapReady ? "opacity-100 scale-100" : "opacity-0 scale-110"
      }`}>
        <RestaurantMap
          restaurants={restaurants}
          flyTo={flyTo}
          onOrder={handleOrder}
        />
      </div>

      {mapReady && (
        <>
          <DineGridLogo />
          <ProfileButton />
          <LocationButton onLocate={handleLocate} />
          <div className="animate-slide-up">
            <GlassSearchBar
              restaurants={restaurants}
              onSelectRestaurant={handleSelectRestaurant}
            />
          </div>
        </>
      )}

      {orderRestaurant && (
        <OrderPanel
          restaurant={orderRestaurant}
          onClose={() => setOrderRestaurant(null)}
        />
      )}
    </div>
  );
};

export default Index;
