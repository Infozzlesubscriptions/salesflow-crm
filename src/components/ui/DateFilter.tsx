import { startOfDay, endOfDay, subDays } from "date-fns";
import { CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DatePicker } from "@/components/ui/DatePicker";
import { cn } from "@/lib/utils";

export type PresetRange = "last7" | "last30" | "last60" | "custom";

export interface DateFilterValue {
  preset: PresetRange;
  start?: Date;
  end?: Date;
}

export interface DateFilterProps {
  value: DateFilterValue;
  onChange: (value: DateFilterValue) => void;
  className?: string;
}

export function getDateRange(value: DateFilterValue): { start: Date; end: Date } {
  const now = new Date();
  switch (value.preset) {
    case "last7":
      return { start: startOfDay(subDays(now, 6)), end: endOfDay(now) };
    case "last30":
      return { start: startOfDay(subDays(now, 29)), end: endOfDay(now) };
    case "last60":
      return { start: startOfDay(subDays(now, 59)), end: endOfDay(now) };
    case "custom":
    default:
      return {
        start: value.start ? startOfDay(value.start) : startOfDay(subDays(now, 59)),
        end: value.end ? endOfDay(value.end) : endOfDay(now),
      };
  }
}

export function DateFilter({ value, onChange, className }: DateFilterProps) {
  return (
    <div className={cn("flex flex-col sm:flex-row sm:items-center gap-3", className)}>
      <div className="inline-flex flex-wrap items-center gap-1.5 rounded-xl bg-slate-100 p-1">
        {[
          { key: "last7", label: "Last 7 Days" },
          { key: "last30", label: "Last 30 Days" },
          { key: "last60", label: "Last 60 Days" },
          { key: "custom", label: "Custom" },
        ].map((preset) => (
          <Button
            key={preset.key}
            variant="ghost"
            size="sm"
            onClick={() =>
              onChange({
                preset: preset.key as PresetRange,
                start: value.start,
                end: value.end,
              })
            }
            className={cn(
              "rounded-lg text-xs font-semibold px-3 py-1.5 h-8 transition-colors",
              value.preset === preset.key
                ? "bg-white text-[#1e3a5f] shadow-sm"
                : "text-slate-500 hover:text-[#1e3a5f] hover:bg-slate-200/50"
            )}
          >
            {preset.label}
          </Button>
        ))}
      </div>

      {value.preset === "custom" && (
        <div className="flex items-center gap-2">
          <DatePicker
            date={value.start}
            onSelect={(d) =>
              onChange({ ...value, preset: "custom", start: d })
            }
            placeholder="Start date"
          />
          <span className="text-slate-400 text-sm">–</span>
          <DatePicker
            date={value.end}
            onSelect={(d) =>
              onChange({ ...value, preset: "custom", end: d })
            }
            placeholder="End date"
          />
        </div>
      )}

      {value.preset !== "custom" && (
        <div className="hidden sm:flex items-center gap-2 text-xs text-slate-500">
          <CalendarDays className="h-3.5 w-3.5" />
          {(() => {
            const { start, end } = getDateRange(value);
            return `${start.toLocaleDateString()} - ${end.toLocaleDateString()}`;
          })()}
        </div>
      )}
    </div>
  );
}
