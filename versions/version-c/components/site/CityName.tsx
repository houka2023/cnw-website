import { cn } from "@/lib/utils";

// Wide Archivo city name. Sized so "Hangzhou" fits a 335px phone column
// and half of a 768px tablet row.
export function CityName({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "display-wide block text-[clamp(44px,6.8vw,120px)] leading-[0.95] font-medium",
        className
      )}
    >
      {children}
    </span>
  );
}
