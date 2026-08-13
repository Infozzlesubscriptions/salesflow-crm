import type { CallRecord } from "@/types/call";

export interface KpiTrend {
  value: string;
  up: boolean;
}

export function getCallsInRange(calls: CallRecord[], start: Date, end: Date) {
  return calls.filter((call) => {
    const d = new Date(call.dateTime);
    return d >= start && d < end;
  });
}

export function computeTrend(current: number, previous: number): KpiTrend | undefined {
  if (previous === 0 || current === previous) return undefined;
  const change = ((current - previous) / previous) * 100;
  return {
    value: `${Math.abs(Math.round(change))}%`,
    up: change >= 0,
  };
}

export function computeAvgScore(calls: CallRecord[]) {
  return calls.length
    ? Math.round(calls.reduce((sum, c) => sum + c.aiScore, 0) / calls.length)
    : 0;
}

export function computeAvgDuration(calls: CallRecord[]) {
  const completed = calls.filter((c) => c.status === "Completed");
  return completed.length
    ? Math.round(
        completed.reduce((sum, c) => sum + c.durationSeconds, 0) / completed.length
      )
    : 0;
}

export function computeFollowUps(calls: CallRecord[]) {
  return calls.filter((c) => c.outcome === "Follow Up").length;
}

export function computeHighIntentCalls(calls: CallRecord[]) {
  return calls.filter((c) => c.analysis.buyerIntent === "High").length;
}

export function computeActiveReps(calls: CallRecord[]) {
  return new Set(calls.map((c) => c.salesperson)).size;
}

export function computeCallsNeedingAttention(calls: CallRecord[]) {
  return calls.filter(
    (c) =>
      c.aiScore < 60 ||
      c.analysis.dealRisk === "High" ||
      c.analysis.dealRisk === "Critical"
  ).length;
}

// Data transformers — these map raw call records into chart-friendly shapes.
// Replace these with HubSpot data mappers when integrating with HubSpot APIs.
export function getOutcomeChartData(calls: CallRecord[]) {
  const counts: Record<string, number> = {};
  calls.forEach((call) => {
    counts[call.outcome] = (counts[call.outcome] || 0) + 1;
  });
  return Object.entries(counts)
    .map(([outcome, count]) => ({ outcome, count }))
    .sort((a, b) => b.count - a.count);
}

export function getRepChartData(calls: CallRecord[]) {
  const counts: Record<string, number> = {};
  calls.forEach((call) => {
    counts[call.salesperson] = (counts[call.salesperson] || 0) + 1;
  });
  return Object.entries(counts)
    .map(([rep, count]) => ({ rep, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 8);
}

export function getAiScoreTrendData(calls: CallRecord[]) {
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
