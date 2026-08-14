import type { CallRecord } from "@/types/call";
import { startOfWeek, endOfWeek, format } from "date-fns";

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
  const byWeek: Record<
    string,
    { scores: number[]; start: Date; end: Date }
  > = {};

  calls.forEach((call) => {
    const date = new Date(call.dateTime);
    const weekStart = startOfWeek(date);
    const weekEnd = endOfWeek(date);
    const key = weekStart.toISOString();

    if (!byWeek[key]) {
      byWeek[key] = { scores: [], start: weekStart, end: weekEnd };
    }
    byWeek[key].scores.push(call.aiScore);
  });

  return Object.values(byWeek)
    .sort((a, b) => a.start.getTime() - b.start.getTime())
    .slice(-8)
    .map(({ scores, start, end }) => {
      const sameMonth =
        start.getMonth() === end.getMonth() &&
        start.getFullYear() === end.getFullYear();
      const period = sameMonth
        ? `${format(start, "MMM d")}–${format(end, "d")}`
        : `${format(start, "MMM d")}–${format(end, "MMM d")}`;

      return {
        period,
        score: Math.round(scores.reduce((a, b) => a + b, 0) / scores.length),
      };
    });
}

export function getCallVolumeData(calls: CallRecord[]) {
  const byDay: Record<string, { iso: string; count: number }> = {};
  calls.forEach((call) => {
    const d = new Date(call.dateTime);
    const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(
      2,
      "0"
    )}-${String(d.getDate()).padStart(2, "0")}`;
    if (!byDay[iso]) {
      byDay[iso] = { iso, count: 0 };
    }
    byDay[iso].count += 1;
  });
  return Object.values(byDay)
    .sort((a, b) => a.iso.localeCompare(b.iso))
    .map(({ iso, count }) => ({
      period: new Date(iso).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      }),
      count,
    }));
}

export function getDurationDistributionData(calls: CallRecord[]) {
  const buckets = [
    { range: "< 5 min", min: 0, max: 300 },
    { range: "5–10 min", min: 300, max: 600 },
    { range: "10–20 min", min: 600, max: 1200 },
    { range: "20+ min", min: 1200, max: Infinity },
  ];
  const counts = buckets.map((bucket) => ({ ...bucket, count: 0 }));
  calls.forEach((call) => {
    const bucket = counts.find(
      (b) => call.durationSeconds >= b.min && call.durationSeconds < b.max
    );
    if (bucket) bucket.count += 1;
  });
  return counts.map(({ range, count }) => ({ range, count }));
}
