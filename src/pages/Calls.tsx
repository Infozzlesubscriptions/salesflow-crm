import { useMemo, useState } from "react";
import { format, isSameDay, isAfter, isBefore, startOfDay, endOfDay } from "date-fns";
import {
  Search,
  SlidersHorizontal,
  FileText,
  ChevronLeft,
  ChevronRight,
  CalendarIcon,
  X,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { AppShell } from "@/components/layout/AppShell";
import { CallDetailDrawer } from "@/components/calls/CallDetailDrawer";
import {
  dummyCalls,
  salespersons,
  formatDuration,
  formatDateTime,
} from "@/data/dummyCalls";
import { cn } from "@/lib/utils";

const outcomes = Array.from(new Set(dummyCalls.map((c) => c.outcome))).sort();
const statuses = Array.from(new Set(dummyCalls.map((c) => c.status))).sort();
const directions = ["Inbound", "Outbound"];

function StatusBadge({ status }: { status: string }) {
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

function OutcomeBadge({ outcome }: { outcome: string }) {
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

function ScoreBadge({ score }: { score: number }) {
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

function DatePicker({
  date,
  onSelect,
  placeholder,
}: {
  date: Date | undefined;
  onSelect: (date: Date | undefined) => void;
  placeholder: string;
}) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className={cn(
            "w-full justify-start text-left font-normal rounded-xl border-slate-200 h-10",
            !date && "text-slate-400"
          )}
        >
          <CalendarIcon className="mr-2 h-4 w-4 text-slate-400" />
          {date ? format(date, "MMM d, yyyy") : placeholder}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <Calendar
          mode="single"
          selected={date}
          onSelect={onSelect}
          initialFocus
        />
      </PopoverContent>
    </Popover>
  );
}

export default function Calls() {
  const [search, setSearch] = useState("");
  const [salesperson, setSalesperson] = useState<string>("all");
  const [outcome, setOutcome] = useState<string>("all");
  const [status, setStatus] = useState<string>("all");
  const [direction, setDirection] = useState<string>("all");
  const [dateFrom, setDateFrom] = useState<Date | undefined>(undefined);
  const [dateTo, setDateTo] = useState<Date | undefined>(undefined);

  const [page, setPage] = useState(1);
  const pageSize = 10;

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return dummyCalls.filter((call) => {
      const callDate = new Date(call.dateTime);
      const matchesSearch =
        call.client.toLowerCase().includes(q) ||
        call.salesperson.toLowerCase().includes(q);
      const matchesSalesperson =
        salesperson === "all" || call.salesperson === salesperson;
      const matchesOutcome = outcome === "all" || call.outcome === outcome;
      const matchesStatus = status === "all" || call.status === status;
      const matchesDirection =
        direction === "all" || call.direction === direction;

      const matchesFrom =
        !dateFrom || isAfter(callDate, startOfDay(dateFrom)) || isSameDay(callDate, dateFrom);
      const matchesTo =
        !dateTo || isBefore(callDate, endOfDay(dateTo)) || isSameDay(callDate, dateTo);

      return (
        matchesSearch &&
        matchesSalesperson &&
        matchesOutcome &&
        matchesStatus &&
        matchesDirection &&
        matchesFrom &&
        matchesTo
      );
    });
  }, [search, salesperson, outcome, status, direction, dateFrom, dateTo]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  const hasActiveFilters =
    search ||
    salesperson !== "all" ||
    outcome !== "all" ||
    status !== "all" ||
    direction !== "all" ||
    dateFrom ||
    dateTo;

  const clearFilters = () => {
    setSearch("");
    setSalesperson("all");
    setOutcome("all");
    setStatus("all");
    setDirection("all");
    setDateFrom(undefined);
    setDateTo(undefined);
    setPage(1);
  };

  return (
    <AppShell>
      <div className="space-y-5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-[#1e3a5f]">
              Call Log
            </h1>
            <p className="text-sm md:text-base text-slate-500 mt-1">
              Review, search, and analyze every sales conversation.
            </p>
          </div>
          <div className="flex items-center gap-3">
            {hasActiveFilters && (
              <Button
                variant="ghost"
                size="sm"
                onClick={clearFilters}
                className="text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg"
              >
                <X className="h-3.5 w-3.5 mr-1.5" />
                Clear filters
              </Button>
            )}
            <div className="text-sm text-slate-500">
              {filtered.length} result{filtered.length !== 1 ? "s" : ""}
            </div>
          </div>
        </div>

        <Card className="border-none shadow-sm rounded-2xl bg-white">
          <CardHeader className="pb-4">
            <CardTitle className="text-base font-semibold text-[#1e3a5f] flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4" />
              Filters
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <Input
                  placeholder="Search calls..."
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setPage(1);
                  }}
                  className="pl-9 rounded-xl border-slate-200 focus-visible:ring-[#1e3a5f]"
                />
              </div>
              <Select
                value={salesperson}
                onValueChange={(v) => {
                  setSalesperson(v);
                  setPage(1);
                }}
              >
                <SelectTrigger className="rounded-xl border-slate-200">
                  <SelectValue placeholder="Salesperson" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All salespeople</SelectItem>
                  {salespersons.map((s) => (
                    <SelectItem key={s} value={s}>
                      {s}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select
                value={outcome}
                onValueChange={(v) => {
                  setOutcome(v);
                  setPage(1);
                }}
              >
                <SelectTrigger className="rounded-xl border-slate-200">
                  <SelectValue placeholder="Outcome" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All outcomes</SelectItem>
                  {outcomes.map((o) => (
                    <SelectItem key={o} value={o}>
                      {o}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select
                value={status}
                onValueChange={(v) => {
                  setStatus(v);
                  setPage(1);
                }}
              >
                <SelectTrigger className="rounded-xl border-slate-200">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All statuses</SelectItem>
                  {statuses.map((s) => (
                    <SelectItem key={s} value={s}>
                      {s}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select
                value={direction}
                onValueChange={(v) => {
                  setDirection(v);
                  setPage(1);
                }}
              >
                <SelectTrigger className="rounded-xl border-slate-200">
                  <SelectValue placeholder="Direction" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All directions</SelectItem>
                  {directions.map((d) => (
                    <SelectItem key={d} value={d}>
                      {d}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <DatePicker
                date={dateFrom}
                onSelect={(d) => {
                  setDateFrom(d);
                  setPage(1);
                }}
                placeholder="From date"
              />
              <DatePicker
                date={dateTo}
                onSelect={(d) => {
                  setDateTo(d);
                  setPage(1);
                }}
                placeholder="To date"
              />
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm rounded-2xl bg-white overflow-hidden">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent border-b-slate-100">
                  <TableHead className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
                    Date & Time
                  </TableHead>
                  <TableHead className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
                    Salesperson
                  </TableHead>
                  <TableHead className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
                    Client
                  </TableHead>
                  <TableHead className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
                    Direction
                  </TableHead>
                  <TableHead className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
                    Status
                  </TableHead>
                  <TableHead className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
                    Outcome
                  </TableHead>
                  <TableHead className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
                    Duration
                  </TableHead>
                  <TableHead className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
                    AI Score
                  </TableHead>
                  <TableHead className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold text-right">
                    Transcript
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginated.map((call) => (
                  <TableRow
                    key={call.id}
                    className="border-b-slate-50 hover:bg-slate-50/80 transition-colors"
                  >
                    <TableCell className="text-xs text-slate-700 whitespace-nowrap">
                      {formatDateTime(call.dateTime)}
                    </TableCell>
                    <TableCell className="text-xs text-slate-700 whitespace-nowrap">
                      {call.salesperson}
                    </TableCell>
                    <TableCell className="text-xs font-medium text-slate-900 whitespace-nowrap">
                      {call.client}
                    </TableCell>
                    <TableCell className="text-xs text-slate-700 whitespace-nowrap">
                      {call.direction}
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={call.status} />
                    </TableCell>
                    <TableCell>
                      <OutcomeBadge outcome={call.outcome} />
                    </TableCell>
                    <TableCell className="text-xs text-slate-700 whitespace-nowrap">
                      {formatDuration(call.durationSeconds)}
                    </TableCell>
                    <TableCell>
                      <ScoreBadge score={call.aiScore} />
                    </TableCell>
                    <TableCell className="text-right">
                      <CallDetailDrawer call={call}>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 text-[#1e3a5f] hover:bg-[#1e3a5f]/10"
                        >
                          <FileText className="h-3.5 w-3.5 mr-1.5" />
                          View
                        </Button>
                      </CallDetailDrawer>
                    </TableCell>
                  </TableRow>
                ))}
                {paginated.length === 0 && (
                  <TableRow>
                    <TableCell
                      colSpan={9}
                      className="text-center py-12 text-slate-500"
                    >
                      No calls match your filters.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
          <div className="flex items-center justify-between border-t border-slate-100 px-4 py-3">
            <p className="text-xs text-slate-500">
              Page {page} of {totalPages}
            </p>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                className="h-8 px-2.5 rounded-lg"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="h-8 px-2.5 rounded-lg"
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
