import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function StatusBadge({ status }: { status: string }) {
  const colors: Record<string, string> = {
    Completed: "bg-emerald-100 text-emerald-700",
    "No Answer": "bg-slate-100 text-slate-700",
    Voicemail: "bg-amber-100 text-amber-700",
    Canceled: "bg-rose-100 text-rose-700",
  };
  return (
    <Badge
      variant="secondary"
      className={cn(
        "font-medium text-[10px] uppercase tracking-wide",
        colors[status]
      )}
    >
      {status}
    </Badge>
  );
}

export function OutcomeBadge({ outcome }: { outcome: string }) {
  const colors: Record<string, string> = {
    "Demo Scheduled": "bg-blue-100 text-blue-700",
    "Proposal Sent": "bg-indigo-100 text-indigo-700",
    "Closed Won": "bg-emerald-100 text-emerald-700",
    "Closed Lost": "bg-rose-100 text-rose-700",
    "Follow Up": "bg-amber-100 text-amber-700",
    "Not Interested": "bg-slate-100 text-slate-700",
    Qualifying: "bg-cyan-100 text-cyan-700",
  };
  return (
    <Badge
      variant="secondary"
      className={cn("font-medium text-[10px]", colors[outcome])}
    >
      {outcome}
    </Badge>
  );
}

export function ScoreBadge({ score }: { score: number }) {
  const color =
    score >= 80
      ? "text-emerald-600 bg-emerald-50"
      : score >= 60
        ? "text-amber-600 bg-amber-50"
        : "text-rose-600 bg-rose-50";
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center h-7 w-10 rounded-lg text-xs font-bold",
        color
      )}
    >
      {score}
    </span>
  );
}
