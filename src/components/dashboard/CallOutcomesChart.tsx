import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export interface CallOutcomeDataPoint {
  outcome: string;
  count: number;
}

interface CallOutcomesChartProps {
  data: CallOutcomeDataPoint[];
}

const PIE_COLORS = [
  "#1e3a5f",
  "#3b82f6",
  "#0ea5e9",
  "#22c55e",
  "#f59e0b",
  "#ef4444",
  "#8b5cf6",
];

export function CallOutcomesChart({ data }: CallOutcomesChartProps) {
  return (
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
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={2}
                dataKey="count"
                nameKey="outcome"
              >
                {data.map((_, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={PIE_COLORS[index % PIE_COLORS.length]}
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
          {data.map((item, idx) => (
            <div key={item.outcome} className="flex items-center gap-1.5">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{
                  backgroundColor: PIE_COLORS[idx % PIE_COLORS.length],
                }}
              />
              <span className="text-xs text-slate-600">{item.outcome}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
