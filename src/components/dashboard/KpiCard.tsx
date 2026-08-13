import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export interface KpiTrend {
  value: string;
  up: boolean;
}

export interface KpiCardProps {
  title: string;
  value: string;
  subtitle: string;
  icon: React.ElementType;
  trend?: KpiTrend;
  onClick?: () => void;
  className?: string;
}

export function KpiCard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  onClick,
  className,
}: KpiCardProps) {
  return (
    <Card
      onClick={onClick}
      className={cn(
        "border-none shadow-sm rounded-2xl bg-white transition-all",
        onClick &&
          "cursor-pointer hover:shadow-md hover:-translate-y-0.5 active:translate-y-0"
      )}
    >
      <CardContent className="p-5">
        <div className="flex items-start justify-between">
          <div className="space-y-3">
            <p className="text-sm font-medium text-slate-500">{title}</p>
            <p className="text-2xl font-bold text-[#1e3a5f]">{value}</p>
          </div>
          <div className="h-10 w-10 rounded-xl bg-[#1e3a5f]/10 flex items-center justify-center">
            <Icon className="h-5 w-5 text-[#1e3a5f]" />
          </div>
        </div>
        <div className="mt-4 flex items-center gap-2">
          {trend && (
            <span
              className={cn(
                "inline-flex items-center gap-0.5 text-xs font-semibold",
                trend.up ? "text-emerald-600" : "text-rose-600"
              )}
            >
              {trend.up ? (
                <ArrowUpRight className="h-3.5 w-3.5" />
              ) : (
                <ArrowDownRight className="h-3.5 w-3.5" />
              )}
              {trend.value}
            </span>
          )}
          <span className="text-xs text-slate-400">{subtitle}</span>
        </div>
      </CardContent>
    </Card>
  );
}
