import {
  Phone,
  TrendingUp,
  Clock,
  RefreshCw,
  Users,
  Target,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { AppShell } from "@/components/layout/AppShell";
import { AiScoreTrendChart } from "@/components/dashboard/AiScoreTrendChart";
import { CallOutcomesChart } from "@/components/dashboard/CallOutcomesChart";
import { CallsByRepChart } from "@/components/dashboard/CallsByRepChart";
import { dummyCalls, formatDuration } from "@/data/dummyCalls";
import type { CallRecord } from "@/types/call";
import { cn } from "@/lib/utils";

function KpiCard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
}: {
  title: string;
  value: string;
  subtitle: string;
  icon: React.ElementType;
  trend?: { value: string; up: boolean };
}) {
  return (
    <Card className="border-none shadow-sm rounded-2xl bg-white">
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

function getCallsInRange(calls: CallRecord[], start: Date, end: Date) {
  return calls.filter((call) => {
    const d = new Date(call.dateTime);
    return d >= start && d < end;
  });
}

function computeTrend(current: number, previous: number) {
  if (previous === 0 || current === previous) return undefined;
  const change = ((current - previous) / previous) * 100;
  return {
    value: `${Math.abs(Math.round(change))}%`,
    up: change >= 0,
  };
}

// Data transformers — these map raw call records into chart-friendly shapes.
// Replace these with HubSpot data mappers when integrating with HubSpot APIs.
function getOutcomeChartData(calls: CallRecord[]) {
  const counts: Record<string, number> = {};
  calls.forEach((call) => {
    counts[call.outcome] = (counts[call.outcome] || 0) + 1;
  });
  return Object.entries(counts)
    .map(([outcome, count]) => ({ outcome, count }))
    .sort((a, b) => b.count - a.count);
}

function getRepChartData(calls: CallRecord[]) {
  const counts: Record<string, number> = {};
  calls.forEach((call) => {
    counts[call.salesperson] = (counts[call.salesperson] || 0) + 1;
  });
  return Object.entries(counts)
    .map(([rep, count]) => ({ rep, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 8);
}

function getAiScoreTrendData(calls: CallRecord[]) {
  const byWeek: Record<string, number[]> = {};
  calls.forEach((call) => {
    const date = new Date(call.dateTime);
    const start = new Date(date.getFullYear(), 0, 1);
    const days = Math.floor(
      (date.getTime() - start.getTime()) / (24 * 60 * 60 * 1000)
    );
    const week = Math.ceil(days / 7);
    const key = `W${week.toString().padStart(2, "0")}`;
    byWeek[key] = byWeek[key] || [];
    byWeek[key].push(call.aiScore);
  });
  return Object.entries(byWeek)
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(-8)
    .map(([period, scores]) => ({
      period,
      score: Math.round(scores.reduce((a, b) => a + b, 0) / scores.length),
    }));
}

export default function Dashboard() {
  const now = new Date();
  const currentStart = new Date(now);
  currentStart.setDate(currentStart.getDate() - 60);
  const previousStart = new Date(now);
  previousStart.setDate(previousStart.getDate() - 120);

  const currentCalls = getCallsInRange(dummyCalls, currentStart, now);
  const previousCalls = getCallsInRange(dummyCalls, previousStart, currentStart);

  const totalCalls = currentCalls.length;
  const previousTotalCalls = previousCalls.length;

  const avgScore = currentCalls.length
    ? Math.round(
        currentCalls.reduce((sum, c) => sum + c.aiScore, 0) / currentCalls.length
      )
    : 0;
  const previousAvgScore = previousCalls.length
    ? Math.round(
        previousCalls.reduce((sum, c) => sum + c.aiScore, 0) / previousCalls.length
      )
    : 0;

  const completedCalls = currentCalls.filter((c) => c.status === "Completed");
  const previousCompletedCalls = previousCalls.filter(
    (c) => c.status === "Completed"
  );
  const avgDuration = completedCalls.length
    ? Math.round(
        completedCalls.reduce((sum, c) => sum + c.durationSeconds, 0) /
          completedCalls.length
      )
    : 0;
  const previousAvgDuration = previousCompletedCalls.length
    ? Math.round(
        previousCompletedCalls.reduce((sum, c) => sum + c.durationSeconds, 0) /
          previousCompletedCalls.length
      )
    : 0;

  const followUps = currentCalls.filter((c) => c.outcome === "Follow Up").length;
  const previousFollowUps = previousCalls.filter(
    (c) => c.outcome === "Follow Up"
  ).length;

  const highIntentCalls = currentCalls.filter(
    (c) => c.analysis.buyerIntent === "High"
  ).length;
  const previousHighIntentCalls = previousCalls.filter(
    (c) => c.analysis.buyerIntent === "High"
  ).length;

  const activeReps = new Set(currentCalls.map((c) => c.salesperson)).size;
  const previousActiveReps = new Set(previousCalls.map((c) => c.salesperson)).size;

  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-[#1e3a5f]">
            Manager Dashboard
          </h1>
          <p className="text-sm md:text-base text-slate-500 mt-1">
            Track team performance, call quality, and pipeline health.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <KpiCard
            title="Total Calls"
            value={totalCalls.toLocaleString()}
            subtitle="Last 60 days"
            icon={Phone}
            trend={computeTrend(totalCalls, previousTotalCalls)}
          />
          <KpiCard
            title="Avg AI Score"
            value={avgScore.toString()}
            subtitle="Out of 100"
            icon={TrendingUp}
            trend={computeTrend(avgScore, previousAvgScore)}
          />
          <KpiCard
            title="Avg Call Duration"
            value={formatDuration(avgDuration)}
            subtitle="Per completed call"
            icon={Clock}
            trend={computeTrend(avgDuration, previousAvgDuration)}
          />
          <KpiCard
            title="Follow-ups Needed"
            value={followUps.toLocaleString()}
            subtitle="Require action"
            icon={RefreshCw}
            trend={computeTrend(followUps, previousFollowUps)}
          />
          <KpiCard
            title="High Intent Calls"
            value={highIntentCalls.toLocaleString()}
            subtitle="Buyer intent = High"
            icon={Target}
            trend={computeTrend(highIntentCalls, previousHighIntentCalls)}
          />
          <KpiCard
            title="Active Reps"
            value={activeReps.toString()}
            subtitle="On the floor"
            icon={Users}
            trend={computeTrend(activeReps, previousActiveReps)}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <AiScoreTrendChart data={getAiScoreTrendData(dummyCalls)} />
          <CallOutcomesChart data={getOutcomeChartData(dummyCalls)} />
        </div>

        <CallsByRepChart data={getRepChartData(dummyCalls)} />
      </div>
    </AppShell>
  );
}
