import { useState, useMemo } from "react";
import { differenceInDays, subDays } from "date-fns";
import {
  Phone,
  TrendingUp,
  Clock,
  RefreshCw,
  Target,
  AlertTriangle,
} from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { AiScoreTrendChart } from "@/components/dashboard/AiScoreTrendChart";
import { CallVolumeChart } from "@/components/dashboard/CallVolumeChart";
import { DurationDistributionChart } from "@/components/dashboard/DurationDistributionChart";
import { KpiCard } from "@/components/dashboard/KpiCard";
import { KpiCallList } from "@/components/dashboard/KpiCallList";
import { DateFilter, getDateRange } from "@/components/ui/DateFilter";
import { dummyCalls, formatDuration } from "@/data/dummyCalls";
import { useAuth } from "@/contexts/AuthContext";
import type { DateFilterValue } from "@/components/ui/DateFilter";
import {
  getCallsInRange,
  computeTrend,
  computeAvgScore,
  computeAvgDuration,
  computeFollowUps,
  computeHighIntentCalls,
  computeCallsNeedingAttention,
  getAiScoreTrendData,
  getCallVolumeData,
  getDurationDistributionData,
} from "@/lib/dashboardMetrics";

export default function RepDashboard() {
  const { user } = useAuth();
  const repName = user?.name || "";

  const [dateFilter, setDateFilter] = useState<DateFilterValue>({
    preset: "last60",
  });

  const { start: currentStart, end: currentEnd } = useMemo(
    () => getDateRange(dateFilter),
    [dateFilter]
  );

  const previousStart = useMemo(() => {
    const windowDays = Math.max(1, differenceInDays(currentEnd, currentStart) + 1);
    return subDays(currentStart, windowDays);
  }, [currentStart, currentEnd]);

  const repCalls = useMemo(
    () => dummyCalls.filter((c) => c.salesperson === repName),
    [repName]
  );

  const currentCalls = getCallsInRange(repCalls, currentStart, currentEnd);
  const previousCalls = getCallsInRange(repCalls, previousStart, currentStart);

  const totalCalls = currentCalls.length;
  const previousTotalCalls = previousCalls.length;

  const avgScore = computeAvgScore(currentCalls);
  const previousAvgScore = computeAvgScore(previousCalls);

  const avgDuration = computeAvgDuration(currentCalls);
  const previousAvgDuration = computeAvgDuration(previousCalls);

  const followUps = computeFollowUps(currentCalls);
  const previousFollowUps = computeFollowUps(previousCalls);

  const highIntentCalls = computeHighIntentCalls(currentCalls);
  const previousHighIntentCalls = computeHighIntentCalls(previousCalls);

  const callsNeedingAttention = computeCallsNeedingAttention(currentCalls);
  const previousCallsNeedingAttention = computeCallsNeedingAttention(previousCalls);

  const rangeLabel =
    dateFilter.preset === "last7"
      ? "Last 7 days"
      : dateFilter.preset === "last30"
        ? "Last 30 days"
        : dateFilter.preset === "last60"
          ? "Last 60 days"
          : "Selected range";

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-[#1e3a5f]">
              My Dashboard
            </h1>
            <p className="text-sm md:text-base text-slate-500 mt-1">
              Review your calls, scores, and coaching priorities.
            </p>
          </div>
          <DateFilter value={dateFilter} onChange={setDateFilter} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <KpiCard
            title="Total Calls"
            value={totalCalls.toLocaleString()}
            subtitle={rangeLabel}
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
          <KpiCallList type="follow-ups" calls={currentCalls}>
            <KpiCard
              title="Follow-ups Needed"
              value={followUps.toLocaleString()}
              subtitle="Require action"
              icon={RefreshCw}
              trend={computeTrend(followUps, previousFollowUps)}
            />
          </KpiCallList>
          <KpiCallList type="high-intent" calls={currentCalls}>
            <KpiCard
              title="High Intent Calls"
              value={highIntentCalls.toLocaleString()}
              subtitle="Buyer intent = High"
              icon={Target}
              trend={computeTrend(highIntentCalls, previousHighIntentCalls)}
            />
          </KpiCallList>
          <KpiCallList type="needs-attention" calls={currentCalls}>
            <KpiCard
              title="Calls Needing Attention"
              value={callsNeedingAttention.toLocaleString()}
              subtitle="Low score or high risk"
              icon={AlertTriangle}
              trend={computeTrend(callsNeedingAttention, previousCallsNeedingAttention)}
            />
          </KpiCallList>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <CallVolumeChart
            data={getCallVolumeData(currentCalls)}
            title="Call Volume Over Time"
          />
          <DurationDistributionChart
            data={getDurationDistributionData(currentCalls)}
          />
        </div>

        <AiScoreTrendChart data={getAiScoreTrendData(currentCalls)} />
      </div>
    </AppShell>
  );
}
