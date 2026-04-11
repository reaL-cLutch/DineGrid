import { User } from "lucide-react";

const ProfileButton = () => {
  return (
    <button
      className="absolute top-4 right-4 z-[1000] glass-strong w-10 h-10 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-200 active:scale-95"
      aria-label="Profile"
    >
      <User className="h-5 w-5 text-foreground" />
    </button>
  );
};

export default ProfileButton;
