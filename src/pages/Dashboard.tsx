import {
  Phone,
  TrendingUp,
  Clock,
  RefreshCw,
  Users,
  Target,
} from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { AiScoreTrendChart } from "@/components/dashboard/AiScoreTrendChart";
import { CallOutcomesChart } from "@/components/dashboard/CallOutcomesChart";
import { CallsByRepChart } from "@/components/dashboard/CallsByRepChart";
import { KpiCard } from "@/components/dashboard/KpiCard";
import { dummyCalls, formatDuration } from "@/data/dummyCalls";
import {
  getCallsInRange,
  computeTrend,
  computeAvgScore,
  computeAvgDuration,
  computeFollowUps,
  computeHighIntentCalls,
  computeActiveReps,
  getOutcomeChartData,
  getRepChartData,
  getAiScoreTrendData,
} from "@/lib/dashboardMetrics";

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

  const avgScore = computeAvgScore(currentCalls);
  const previousAvgScore = computeAvgScore(previousCalls);

  const avgDuration = computeAvgDuration(currentCalls);
  const previousAvgDuration = computeAvgDuration(previousCalls);

  const followUps = computeFollowUps(currentCalls);
  const previousFollowUps = computeFollowUps(previousCalls);

  const highIntentCalls = computeHighIntentCalls(currentCalls);
  const previousHighIntentCalls = computeHighIntentCalls(previousCalls);

  const activeReps = computeActiveReps(currentCalls);
  const previousActiveReps = computeActiveReps(previousCalls);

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
