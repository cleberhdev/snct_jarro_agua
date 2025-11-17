import { cn } from "@/lib/utils";

interface WaterJugProps {
  capacity: number;
  current: number;
  label: string;
  className?: string;
}

export const WaterJug = ({ capacity, current, label, className }: WaterJugProps) => {
  const fillPercentage = (current / capacity) * 100;

  return (
    <div className={cn("flex flex-col items-center gap-4", className)}>
      <div className="relative w-32 h-48 bg-card border-4 border-primary rounded-b-3xl rounded-t-lg overflow-hidden shadow-ocean">
        <div 
          className="absolute bottom-0 w-full bg-gradient-water transition-all duration-700 ease-out"
          style={{ height: `${fillPercentage}%` }}
        >
          <div className="absolute inset-0 bg-water-cyan/30 animate-pulse" />
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-3xl font-bold text-primary z-10 drop-shadow-lg">
            {current}mL
          </span>
        </div>
      </div>
      <div className="text-center">
        <p className="font-semibold text-lg text-primary">{label}</p>
        <p className="text-sm text-muted-foreground">Capacidade: {capacity}mL</p>
      </div>
    </div>
  );
};
