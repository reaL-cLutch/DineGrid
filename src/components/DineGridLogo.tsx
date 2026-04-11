import { useState, useEffect } from "react";

const FULL_TEXT = "DineGrid";

const DineGridLogo = () => {
  const [displayed, setDisplayed] = useState("");
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setDisplayed(FULL_TEXT.slice(0, i));
      if (i >= FULL_TEXT.length) {
        clearInterval(interval);
        // Blink cursor a few times then hide
        setTimeout(() => setShowCursor(false), 1500);
      }
    }, 120);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute top-4 left-4 z-[1000]">
      <h1
        className="text-xl md:text-2xl font-bold tracking-tight text-foreground drop-shadow-md"
        style={{ fontFamily: "'Space Grotesk', 'SF Pro Display', sans-serif" }}
      >
        {displayed}
        <span
          className={`inline-block w-[2px] h-[1.1em] bg-primary ml-0.5 align-middle ${
            showCursor ? "animate-pulse" : "opacity-0"
          }`}
        />
      </h1>
    </div>
  );
};

export default DineGridLogo;
