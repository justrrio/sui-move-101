// ActionButton.tsx (Revisi untuk Warna Dinamis)
import type { ReactNode } from "react";
import { Loader2Icon } from "lucide-react";

import { Button } from "@/components/ui/button";

type ActionButtonProps = {
  onClick: () => void;
  disabled: boolean;
  isPending: boolean;
  label: string;
  icon: ReactNode;
  colorScheme?: "slate" | "red" | "pink" | "yellow"; // Prop baru untuk warna
};

export function ActionButton({
  onClick,
  disabled,
  isPending,
  label,
  icon,
  colorScheme = "slate", // Default ke 'slate'
}: ActionButtonProps) {
  // Objek untuk menyimpan kelas warna berdasarkan skema
  const colorClasses = {
    slate:
      "from-slate-600 to-slate-700 hover:from-slate-500 hover:to-slate-600 border-slate-800",
    red: "from-red-500 to-orange-500 hover:from-red-400 hover:to-orange-400 border-red-700",
    pink: "from-pink-500 to-rose-500 hover:from-pink-400 hover:to-rose-400 border-pink-700",
    yellow:
      "from-yellow-500 to-amber-500 hover:from-yellow-400 hover:to-amber-400 border-yellow-700",
  };

  return (
    <Button
      onClick={onClick}
      disabled={disabled}
      className={`
        w-full cursor-pointer bg-gradient-to-r border-4 shadow-[4px_4px_0px_rgba(0,0,0,0.8)] 
        font-bold text-white transform hover:scale-105 transition-all 
        disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100
        ${colorClasses[colorScheme]}
      `}
    >
      {isPending ? (
        <Loader2Icon className="mr-2 h-4 w-4 animate-spin" />
      ) : (
        <div className="mr-2 h-4 w-4">{icon}</div>
      )}
      {label}
    </Button>
  );
}
