// StatDisplay.tsx (Revisi untuk Warna Background Lebih Terang)

import { Progress } from "@/components/ui/progress";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import type { ReactNode } from "react";

// Helper component for individual stat display
type StatDisplayProps = {
  icon: ReactNode;
  label: string;
  value: number;
};

export function StatDisplay({ icon, label, value }: StatDisplayProps) {
  return (
    <Tooltip>
      <TooltipTrigger className="w-full cursor-pointer">
        <div className="flex items-center gap-3 w-full bg-white/80 p-2 rounded-lg border-2 border-slate-300 shadow-[1px_1px_0px_rgba(0,0,0,0.2)] transition-all hover:bg-white">
          {" "}
          {/* Warna background lebih terang */}
          <div className="w-7 h-7 bg-slate-100 p-1 rounded-md border border-slate-400 flex items-center justify-center">
            {icon}
          </div>
          <div className="flex-1">
            <div className="text-sm font-bold text-slate-700 mb-1">{label}</div>
            <Progress
              value={value}
              className="w-full h-3 border-2 border-slate-400 bg-slate-200 [&>div]:bg-gradient-to-r [&>div]:from-emerald-400 [&>div]:to-green-500 [&>div]:shadow-sm"
            />
          </div>
          <span className="text-sm font-bold text-slate-800 min-w-[3rem] text-right">
            {Math.round(value)}/100
          </span>
        </div>
      </TooltipTrigger>
      <TooltipContent className="bg-slate-800 text-white text-sm px-3 py-1.5 rounded-md shadow-lg border border-slate-600 z-50">
        <p>
          {label}: {Math.round(value)} / 100
        </p>
      </TooltipContent>
    </Tooltip>
  );
}
