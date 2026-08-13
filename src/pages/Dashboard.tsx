import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  Phone,
  TrendingUp,
  Clock,
  CheckCircle,
  RefreshCw,
  Users,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AppShell } from "@/components/layout/AppShell";
import { dummyCalls, formatDuration } from "@/data/dummyCalls";
import { cn } from "@/lib/utils";

function KpiCard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  trendUp,
}: {
  title: string;
  value: string;
  subtitle: string;
  icon: React.ElementType;
  trend?: string;
  trendUp?: boolean;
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
                trendUp ? "text-emerald-600" : "text-rose-600"
              )}
            >
              {trendUp ? (
                <ArrowUpRight className="h-3.5 w-3.5" />
              ) : (
                <ArrowDownRight className="h-3.5 w-3.5" />
              )}
              {trend}
            </span>
          )}
          <span className="text-xs text-slate-400">{subtitle}</span>
        </div>
      </CardContent>
    </Card>
  );
}

export default function Dashboard() {
  const totalCalls = dummyCalls.length;
  const completedCalls = dummyCalls.filter((c) => c.status === "Completed").length;
  const avgScore = Math.round(
    dummyCalls.reduce((sum, c) => sum + c.aiScore, 0) / totalCalls
  );
  const avgDuration = Math.round(
    dummyCalls.reduce((sum, c) => sum + c.durationSeconds, 0) / totalCalls
  );
  const connectRate = Math.round((completedCalls / totalCalls) * 100);
  const followUps = dummyCalls.filter((c) => c.outcome === "Follow Up").length;

  // Outcome distribution
  const outcomeCounts: Record<string, number> = {};
  dummyCalls.forEach((c) => {
    outcomeCounts[c.outcome] = (outcomeCounts[c.outcome] || 0) + 1;
  });
  const outcomeData = Object.entries(outcomeCounts).map(([name, value]) => ({
    name,
    value,
  }));

  // Score trend (by week)
  const dateToWeek = (iso: string) => {
    const d = new Date(iso);
    const start = new Date(d.getFullYear(), 0, 1);
    const days = Math.floor(
      (d.getTime() - start.getTime()) / (24 * 60 * 60 * 1000)
    );
    const week = Math.ceil(days / 7);
    return `${d.getFullYear()}-W${week.toString().padStart(2, "0")}`;
  };
  const scoreByWeek: Record<string, number[]> = {};
  dummyCalls.forEach((c) => {
    const w = dateToWeek(c.dateTime);
    scoreByWeek[w] = scoreByWeek[w] || [];
    scoreByWeek[w].push(c.aiScore);
  });
  const trendData = Object.entries(scoreByWeek)
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(-8)
    .map(([week, scores]) => ({
      week: week.split("-W")[1],
      score: Math.round(scores.reduce((a, b) => a + b, 0) / scores.length),
    }));

  // Calls by salesperson
  const repCounts: Record<string, number> = {};
  dummyCalls.forEach((c) => {
    repCounts[c.salesperson] = (repCounts[c.salesperson] || 0) + 1;
  });
  const repData = Object.entries(repCounts)
    .map(([name, value]) => ({ name: name.split(" ")[0], value }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 8);

  const pieColors = ["#1e3a5f", "#3b82f6", "#0ea5e9", "#22c55e", "#f59e0b", "#ef4444", "#8b5cf6"];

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

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          <KpiCard
            title="Total Calls"
            value={totalCalls.toString()}
            subtitle="Last 60 days"
            icon={Phone}
            trend="12%"
            trendUp
          />
          <KpiCard
            title="Avg AI Score"
            value={avgScore.toString()}
            subtitle="Out of 100"
            icon={TrendingUp}
            trend="5%"
            trendUp
          />
          <KpiCard
            title="Connect Rate"
            value={`${connectRate}%`}
            subtitle={`${completedCalls} completed calls`}
            icon={CheckCircle}
            trend="3%"
            trendUp
          />
          <KpiCard
            title="Avg Call Duration"
            value={formatDuration(avgDuration)}
            subtitle="Per completed call"
            icon={Clock}
            trend="8%"
            trendUp
          />
          <KpiCard
            title="Follow-ups Needed"
            value={followUps.toString()}
            subtitle="Require action"
            icon={RefreshCw}
            trend="2%"
            trendUp={false}
          />
          <KpiCard
            title="Active Reps"
            value={Object.keys(repCounts).length.toString()}
            subtitle="On the floor"
            icon={Users}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Card className="border-none shadow-sm rounded-2xl bg-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-semibold text-[#1e3a5f]">
                AI Score Trend
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={trendData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="week" tick={{ fontSize: 12 }} stroke="#94a3b8" />
                    <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} stroke="#94a3b8" />
                    <Tooltip
                      contentStyle={{
                        borderRadius: "0.75rem",
                        border: "none",
                        boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="score"
                      stroke="#1e3a5f"
                      strokeWidth={3}
                      dot={{ r: 4, fill: "#1e3a5f" }}
                      activeDot={{ r: 6 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm rounded-2xl bg-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-semibold text-[#1e3a5f]">
                Call Outcomes
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={outcomeData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={90}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {outcomeData.map((_, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={pieColors[index % pieColors.length]}
                        />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        borderRadius: "0.75rem",
                        border: "none",
                        boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex flex-wrap gap-3 justify-center mt-2">
                {outcomeData.map((item, idx) => (
                  <div key={item.name} className="flex items-center gap-1.5">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{
                        backgroundColor: pieColors[idx % pieColors.length],
                      }}
                    />
                    <span className="text-xs text-slate-600">{item.name}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="border-none shadow-sm rounded-2xl bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold text-[#1e3a5f]">
              Calls by Salesperson
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={repData} layout="vertical" margin={{ left: 8 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" horizontal={false} />
                  <XAxis type="number" tick={{ fontSize: 12 }} stroke="#94a3b8" />
                  <YAxis
                    dataKey="name"
                    type="category"
                    tick={{ fontSize: 12 }}
                    stroke="#94a3b8"
                    width={60}
                  />
                  <Tooltip
                    contentStyle={{
                      borderRadius: "0.75rem",
                      border: "none",
                      boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                    }}
                  />
                  <Bar dataKey="value" fill="#1e3a5f" radius={[0, 6, 6, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
