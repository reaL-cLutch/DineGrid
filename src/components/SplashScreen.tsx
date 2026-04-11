import { useState, useEffect } from "react";

interface SplashScreenProps {
  onComplete: () => void;
}

const SplashScreen = ({ onComplete }: SplashScreenProps) => {
  const [phase, setPhase] = useState<"enter" | "hold" | "exit">("enter");

  useEffect(() => {
    const holdTimer = setTimeout(() => setPhase("hold"), 100);
    const exitTimer = setTimeout(() => setPhase("exit"), 2200);
    const doneTimer = setTimeout(onComplete, 3400);
    return () => {
      clearTimeout(holdTimer);
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden"
      style={{ background: "linear-gradient(135deg, hsl(355, 82%, 55%) 0%, hsl(355, 82%, 40%) 50%, hsl(20, 70%, 30%) 100%)" }}
    >
      {/* Animated rings */}
      <div className="absolute inset-0 flex items-center justify-center">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="absolute rounded-full border border-white/10"
            style={{
              width: `${i * 250}px`,
              height: `${i * 250}px`,
              animation: `pulse-ring ${2 + i * 0.5}s ease-in-out infinite`,
              animationDelay: `${i * 0.3}s`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div
        className={`relative text-center transition-all duration-1000 ${
          phase === "enter" ? "opacity-0 scale-90" : ""
        } ${phase === "hold" ? "opacity-100 scale-100" : ""} ${
          phase === "exit" ? "splash-title-exit" : ""
        }`}
      >
        {/* Fork & Knife icon */}
        <div className="mb-6 text-6xl md:text-7xl">🍽️</div>

        <h1 className="text-5xl md:text-7xl font-black tracking-tight text-white mb-4"
          style={{ fontFamily: "'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif", textShadow: "0 4px 30px rgba(0,0,0,0.3)" }}
        >
          Bangalore Bites
        </h1>

        <p
          className="text-lg md:text-xl text-white/80 font-light tracking-widest uppercase"
          style={{
            animation: "splash-subtitle 0.8s ease-out 0.5s both",
          }}
        >
          Discover • Order • Enjoy
        </p>

        {/* Loading bar */}
        <div className="mt-8 mx-auto w-48 h-1 bg-white/20 rounded-full overflow-hidden">
          <div
            className="h-full bg-white rounded-full transition-all duration-[2000ms] ease-out"
            style={{ width: phase === "enter" ? "0%" : "100%" }}
          />
        </div>
      </div>

      {/* Floating food emojis */}
      {["🍔", "🍕", "🍛", "☕", "🌮", "🧇", "🍗", "🥪"].map((emoji, i) => (
        <div
          key={i}
          className="absolute text-3xl opacity-20"
          style={{
            top: `${10 + Math.random() * 80}%`,
            left: `${5 + Math.random() * 90}%`,
            animation: `pulse-ring ${3 + Math.random() * 2}s ease-in-out infinite`,
            animationDelay: `${Math.random() * 2}s`,
          }}
        >
          {emoji}
        </div>
      ))}
    </div>
  );
};

export default SplashScreen;
