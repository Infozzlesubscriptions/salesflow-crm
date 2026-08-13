import type { CallRecord } from "@/types/call";
import { formatDuration } from "@/data/dummyCalls";

export function exportCallsToCsv(calls: CallRecord[], filename?: string) {
  const headers = [
    "Record ID",
    "Date & Time",
    "Salesperson",
    "Client",
    "Email",
    "Phone Number",
    "Country/Region",
    "Company",
    "Direction",
    "Status",
    "Outcome",
    "Duration",
    "AI Score",
    "Buyer Intent",
    "Sentiment",
    "Deal Risk",
    "Deal",
    "Pipeline",
    "Stage",
    "Recording URL",
    "Call Notes",
  ];

  const rows = calls.map((call) => [
    call.recordId,
    call.dateTime,
    call.salesperson,
    call.client,
    call.email,
    call.phoneNumber,
    call.countryRegion,
    call.company,
    call.direction,
    call.status,
    call.outcome,
    formatDuration(call.durationSeconds),
    call.aiScore,
    call.analysis.buyerIntent,
    call.analysis.sentiment,
    call.analysis.dealRisk,
    call.deal,
    call.pipeline,
    call.stage,
    call.recordingUrl,
    call.callNotes,
  ]);

  const escape = (val: string | number) => {
    const str = String(val);
    if (str.includes(",") || str.includes('"') || str.includes("\n")) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };

  const csv = [headers.join(","), ...rows.map((r) => r.map(escape).join(","))].join(
    "\n"
  );

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename || `calls-export-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
