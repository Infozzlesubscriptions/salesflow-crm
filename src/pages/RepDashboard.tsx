import { Phone, TrendingUp, Clock, RefreshCw, Target, AlertTriangle } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { AiScoreTrendChart } from "@/components/dashboard/AiScoreTrendChart";
import { CallOutcomesChart } from "@/components/dashboard/CallOutcomesChart";
import { KpiCard } from "@/components/dashboard/KpiCard";
import { dummyCalls, formatDuration } from "@/data/dummyCalls";
import { useAuth } from "@/contexts/AuthContext";
import {
  getCallsInRange,
  computeTrend,
  computeAvgScore,
  computeAvgDuration,
  computeFollowUps,
  computeHighIntentCalls,
  computeCallsNeedingAttention,
  getOutcomeChartData,
  getAiScoreTrendData,
} from "@/lib/dashboardMetrics";

export default function RepDashboard() {
  const { user } = useAuth();
  const repName = user?.name || "";

  const now = new Date();
  const currentStart = new Date(now);
  currentStart.setDate(currentStart.getDate() - 60);
  const previousStart = new Date(now);
  previousStart.setDate(previousStart.getDate() - 120);

  const repCalls = dummyCalls.filter((c) => c.salesperson === repName);
  const currentCalls = getCallsInRange(repCalls, currentStart, now);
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

  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-[#1e3a5f]">
            My Dashboard
          </h1>
          <p className="text-sm md:text-base text-slate-500 mt-1">
            Review your calls, scores, and coaching priorities.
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
            title="Calls Needing Attention"
            value={callsNeedingAttention.toLocaleString()}
            subtitle="Low score or high risk"
            icon={AlertTriangle}
            trend={computeTrend(callsNeedingAttention, previousCallsNeedingAttention)}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <AiScoreTrendChart data={getAiScoreTrendData(repCalls)} />
          <CallOutcomesChart data={getOutcomeChartData(repCalls)} />
        </div>
      </div>
    </AppShell>
  );
}
