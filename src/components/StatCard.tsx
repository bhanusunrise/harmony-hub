import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  change?: number;
  icon: LucideIcon;
  className?: string;
}

export function StatCard({ title, value, change, icon: Icon, className }: StatCardProps) {
  return (
    <div className={cn(
      "rounded-lg border bg-card p-5 shadow-card transition-shadow duration-200 hover:shadow-card-hover",
      className
    )}>
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="text-2xl font-semibold tabular-nums text-foreground">{value}</p>
        </div>
        <div className="rounded-lg bg-primary/8 p-2.5">
          <Icon className="h-5 w-5 text-primary" />
        </div>
      </div>
      {change !== undefined && (
        <p className={cn(
          "mt-3 text-xs font-medium",
          change >= 0 ? "text-success" : "text-destructive"
        )}>
          {change >= 0 ? '↑' : '↓'} {Math.abs(change)}% from last month
        </p>
      )}
    </div>
  );
}
