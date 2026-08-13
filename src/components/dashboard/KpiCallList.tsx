import { useMemo, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Search, FileText } from "lucide-react";
import type { CallRecord } from "@/types/call";
import { CallDetailDrawer } from "@/components/calls/CallDetailDrawer";
import { ScoreBadge, OutcomeBadge } from "@/components/calls/CallBadges";
import { formatDateTime, formatDuration } from "@/data/dummyCalls";

export type KpiListType = "high-intent" | "needs-attention" | "follow-ups";

const titles: Record<KpiListType, string> = {
  "high-intent": "High Intent Calls",
  "needs-attention": "Calls Needing Attention",
  "follow-ups": "Follow-ups Needed",
};

const descriptions: Record<KpiListType, string> = {
  "high-intent": "Calls where the buyer showed strong intent to move forward.",
  "needs-attention": "Low-scoring or high-risk calls that need coaching or intervention.",
  "follow-ups": "Calls marked with a follow-up outcome that require next steps.",
};

function filterCalls(type: KpiListType, calls: CallRecord[]) {
  switch (type) {
    case "high-intent":
      return calls.filter((c) => c.analysis.buyerIntent === "High");
    case "needs-attention":
      return calls.filter(
        (c) =>
          c.aiScore < 60 ||
          c.analysis.dealRisk === "High" ||
          c.analysis.dealRisk === "Critical"
      );
    case "follow-ups":
      return calls.filter((c) => c.outcome === "Follow Up");
    default:
      return calls;
  }
}

export function KpiCallList({
  type,
  calls,
  children,
}: {
  type: KpiListType;
  calls: CallRecord[];
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const subset = filterCalls(type, calls);
    if (!search.trim()) return subset;
    const q = search.toLowerCase();
    return subset.filter(
      (c) =>
        c.client.toLowerCase().includes(q) ||
        c.salesperson.toLowerCase().includes(q) ||
        c.company.toLowerCase().includes(q)
    );
  }, [type, calls, search]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-w-4xl w-[95vw] max-h-[85vh] flex flex-col p-0">
        <DialogHeader className="px-6 pt-5 pb-0 text-left">
          <DialogTitle className="text-lg font-bold text-[#1e3a5f]">
            {titles[type]}
          </DialogTitle>
          <p className="text-sm text-slate-500">{descriptions[type]}</p>
        </DialogHeader>

        <div className="px-6 py-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input
              placeholder="Search by client, rep, or company..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 rounded-xl border-slate-200 focus-visible:ring-[#1e3a5f]"
            />
          </div>
        </div>

        <ScrollArea className="flex-1 px-6 pb-6">
          <div className="rounded-2xl border border-slate-100 overflow-hidden min-w-[640px]">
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
                      Outcome
                    </TableHead>
                    <TableHead className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
                      Duration
                    </TableHead>
                    <TableHead className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
                      AI Score
                    </TableHead>
                    <TableHead className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold text-right">
                      Details
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filtered.map((call) => (
                    <TableRow
                      key={call.id}
                      className="border-b-slate-50 hover:bg-slate-50/80"
                    >
                      <TableCell className="text-xs text-slate-700 whitespace-nowrap">
                        {formatDateTime(call.dateTime)}
                      </TableCell>
                      <TableCell className="text-xs text-slate-700 whitespace-nowrap">
                        {call.salesperson}
                      </TableCell>
                      <TableCell className="text-xs font-medium text-slate-900 whitespace-nowrap">
                        {call.client}
                        <span className="block text-[10px] font-normal text-slate-500">
                          {call.company}
                        </span>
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
                  {filtered.length === 0 && (
                    <TableRow>
                      <TableCell
                        colSpan={7}
                        className="text-center py-12 text-slate-500"
                      >
                        No {titles[type].toLowerCase()} match your search.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}