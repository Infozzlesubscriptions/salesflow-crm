import { useState, useEffect, useRef } from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { toast } from "sonner";
import {
  Phone,
  Clock,
  User,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  HelpCircle,
  MessageSquareWarning,
  Lightbulb,
  Target,
  Dumbbell,
  CalendarArrowUp,
  ShieldCheck,
  FileText,
  Bot,
  StickyNote,
  Save,
  Mail,
  Globe,
  Hash,
  Video,
  NotebookText,
  ChevronDown,
  ChevronUp,
  ScrollText,
  FileSearch,
} from "lucide-react";
import { useCallNotes, useManagerNotes } from "@/hooks/useCallNotes";
import type { CallRecord } from "@/types/call";
import { formatDateTime, formatDuration } from "@/data/dummyCalls";
import { useAuth } from "@/contexts/AuthContext";
import { cn } from "@/lib/utils";

function ScoreRing({ score }: { score: number }) {
  const color =
    score >= 80
      ? "text-emerald-600"
      : score >= 60
      ? "text-amber-500"
      : "text-rose-600";
  return (
    <div className="relative h-20 w-20">
      <svg className="h-full w-full -rotate-90" viewBox="0 0 36 36">
        <path
          className="text-slate-100"
          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
        />
        <path
          className={color}
          strokeDasharray={`${score}, 100`}
          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className={cn("text-lg font-bold", color)}>{score}</span>
      </div>
    </div>
  );
}

function Section({
  title,
  icon: Icon,
  children,
  variant = "default",
}: {
  title: string;
  icon: React.ElementType;
  children: React.ReactNode;
  variant?: "default" | "warning" | "success" | "danger";
}) {
  const headerColors = {
    default: "text-[#1e3a5f]",
    warning: "text-amber-600",
    success: "text-emerald-600",
    danger: "text-rose-600",
  };

  return (
    <Card className="border-none shadow-sm rounded-2xl bg-white">
      <CardHeader className="pb-3">
        <CardTitle
          className={cn(
            "text-sm font-semibold flex items-center gap-2",
            headerColors[variant]
          )}
        >
          <Icon className="h-4 w-4" />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-0">{children}</CardContent>
    </Card>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item, i) => (
        <li
          key={i}
          className="flex items-start gap-2 text-sm text-slate-700 leading-relaxed"
        >
          <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#1e3a5f] shrink-0" />
          {item}
        </li>
      ))}
    </ul>
  );
}

function MetaBadge({
  label,
  value,
  valueColor,
}: {
  label: string;
  value: string;
  valueColor?: string;
}) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">
        {label}
      </span>
      <span
        className={cn(
          "text-sm font-semibold",
          valueColor || "text-slate-900"
        )}
      >
        {value}
      </span>
    </div>
  );
}

function ContactField({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <div className="flex items-start gap-2">
      <div className="h-7 w-7 rounded-lg bg-[#1e3a5f]/10 flex items-center justify-center shrink-0">
        <Icon className="h-3.5 w-3.5 text-[#1e3a5f]" />
      </div>
      <div className="min-w-0">
        <p className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">
          {label}
        </p>
        <p className="text-sm font-medium text-slate-900 truncate" title={value}>
          {value}
        </p>
      </div>
    </div>
  );

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className="group block rounded-xl hover:bg-slate-50 p-2 -m-2 transition-colors"
      >
        {content}
      </a>
    );
  }

  return <div className="p-2 -m-2">{content}</div>;
}

function NotesEditor({
  title,
  icon: Icon,
  value,
  onChange,
  onSave,
  disabled,
  placeholder,
}: {
  title: string;
  icon: React.ElementType;
  value: string;
  onChange: (value: string) => void;
  onSave: () => void;
  disabled: boolean;
  placeholder: string;
}) {
  return (
    <Card className="border-none shadow-sm rounded-2xl bg-white">
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-semibold text-[#1e3a5f] flex items-center gap-2">
          <Icon className="h-4 w-4" />
          {title}
          {disabled && (
            <span className="ml-auto text-[10px] uppercase tracking-wider text-slate-400 font-semibold">
              View only
            </span>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-0 space-y-3">
        <Textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          disabled={disabled}
          className="min-h-[120px] rounded-xl border-slate-200 focus-visible:ring-[#1e3a5f] resize-none disabled:bg-slate-50 disabled:text-slate-600"
        />
        {!disabled && (
          <div className="flex justify-end">
            <Button
              onClick={onSave}
              className="bg-[#1e3a5f] hover:bg-[#152a45] text-white rounded-xl"
              size="sm"
            >
              <Save className="h-4 w-4 mr-1.5" />
              Save Notes
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export function CallDetailDrawer({
  call,
  children,
}: {
  call: CallRecord;
  children: React.ReactNode;
}) {
  const [contactOpen, setContactOpen] = useState(true);
  const transcriptRef = useRef<HTMLDivElement>(null);
  const analysisRef = useRef<HTMLDivElement>(null);

  const sentimentColor = {
    Positive: "bg-emerald-100 text-emerald-700",
    Neutral: "bg-slate-100 text-slate-700",
    Mixed: "bg-amber-100 text-amber-700",
    Negative: "bg-rose-100 text-rose-700",
  }[call.analysis.sentiment];

  const intentColor = {
    High: "bg-emerald-100 text-emerald-700",
    Medium: "bg-amber-100 text-amber-700",
    Low: "bg-rose-100 text-rose-700",
  }[call.analysis.buyerIntent];

  const riskColor = {
    Low: "bg-emerald-100 text-emerald-700",
    Medium: "bg-amber-100 text-amber-700",
    High: "bg-rose-100 text-rose-700",
    Critical: "bg-red-100 text-red-700",
  }[call.analysis.dealRisk];

  const scrollTo = (ref: React.RefObject<HTMLDivElement | null>) => {
    ref.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <Sheet>
      <SheetTrigger asChild>{children}</SheetTrigger>
      <SheetContent
        side="right"
        className="w-full sm:max-w-3xl p-0 bg-slate-50 border-l-slate-200 flex flex-col"
      >
        <SheetHeader className="border-b bg-white px-6 py-5 space-y-0 text-left shrink-0">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1 min-w-0">
              <SheetTitle className="text-lg font-bold text-[#1e3a5f] truncate">
                {call.client}
              </SheetTitle>
              <p className="text-sm text-slate-500 flex items-center gap-2 flex-wrap">
                <Phone className="h-3.5 w-3.5" />
                {call.direction}
                <span className="text-slate-300">•</span>
                <Clock className="h-3.5 w-3.5" />
                {formatDuration(call.durationSeconds)}
              </p>
            </div>
            <ScoreRing score={call.analysis.overallScore} />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-5">
            <MetaBadge label="Salesperson" value={call.salesperson} />
            <MetaBadge label="Date & Time" value={formatDateTime(call.dateTime)} />
            <MetaBadge label="Outcome" value={call.outcome} />
            <MetaBadge label="Stage" value={call.stage} />
          </div>

          <div className="flex flex-wrap gap-2 mt-4">
            <Badge variant="secondary" className={cn("font-medium", sentimentColor)}>
              Sentiment: {call.analysis.sentiment}
            </Badge>
            <Badge variant="secondary" className={cn("font-medium", intentColor)}>
              Buyer Intent: {call.analysis.buyerIntent}
            </Badge>
            <Badge variant="secondary" className={cn("font-medium", riskColor)}>
              Deal Risk: {call.analysis.dealRisk}
            </Badge>
            <Badge
              variant="secondary"
              className="font-medium bg-[#1e3a5f]/10 text-[#1e3a5f]"
            >
              Confidence: {call.analysis.analysisConfidence}%
            </Badge>
          </div>
        </SheetHeader>

        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur border-b px-6 py-3 flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setContactOpen(true);
                scrollTo(transcriptRef);
              }}
              className="rounded-xl border-slate-200 text-slate-700 hover:bg-slate-50"
            >
              <ScrollText className="h-4 w-4 mr-1.5" />
              Transcript
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setContactOpen(false);
                scrollTo(analysisRef);
              }}
              className="rounded-xl border-slate-200 text-slate-700 hover:bg-slate-50"
            >
              <FileSearch className="h-4 w-4 mr-1.5" />
              AI Analysis
            </Button>
          </div>
          <Collapsible open={contactOpen} onOpenChange={setContactOpen}>
            <CollapsibleTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="text-slate-500 hover:text-[#1e3a5f] rounded-xl h-8"
              >
                {contactOpen ? (
                  <>
                    <ChevronUp className="h-4 w-4 mr-1" />
                    Hide details
                  </>
                ) : (
                  <>
                    <ChevronDown className="h-4 w-4 mr-1" />
                    Show details
                  </>
                )}
              </Button>
            </CollapsibleTrigger>
          </Collapsible>
        </div>

        <ScrollArea className="flex-1 min-h-0">
          <div className="px-6 py-5 space-y-5">
            <Collapsible open={contactOpen} onOpenChange={setContactOpen}>
              <CollapsibleContent>
                <div className="rounded-2xl bg-white p-5 shadow-sm border border-slate-100">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <ContactField icon={Hash} label="Record ID" value={call.recordId} />
                    <ContactField
                      icon={Mail}
                      label="Email"
                      value={call.email}
                      href={`mailto:${call.email}`}
                    />
                    <ContactField icon={Phone} label="Phone" value={call.phoneNumber} />
                    <ContactField
                      icon={Globe}
                      label="Country / Region"
                      value={call.countryRegion}
                    />
                    <ContactField
                      icon={Video}
                      label="Recording"
                      value={call.recordingUrl}
                      href={call.recordingUrl}
                    />
                  </div>
                </div>
              </CollapsibleContent>
            </Collapsible>

            <div ref={transcriptRef}>
              <TranscriptContent call={call} />
            </div>

            <div ref={analysisRef}>
              <AnalysisContent call={call} />
            </div>
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}

function TranscriptContent({ call }: { call: CallRecord }) {
  const { user } = useAuth();
  const isRep = user?.role === "rep";

  const lines = call.transcript.split("\n").filter((l) => l.trim());

  const { notes: callNotes, updateNotes: updateCallNotes, ready: callNotesReady } = useCallNotes(
    call.id,
    call.callNotes
  );
  const [callNotesDraft, setCallNotesDraft] = useState(callNotes);

  const { notes: managerNotes, updateNotes: updateManagerNotes, ready: managerNotesReady } = useManagerNotes(
    call.id
  );
  const [managerNotesDraft, setManagerNotesDraft] = useState(managerNotes);

  useEffect(() => {
    if (callNotesReady) setCallNotesDraft(callNotes);
  }, [callNotes, callNotesReady, call.id]);

  useEffect(() => {
    if (managerNotesReady) setManagerNotesDraft(managerNotes);
  }, [managerNotes, managerNotesReady, call.id]);

  const handleSaveCallNotes = () => {
    updateCallNotes(callNotesDraft);
    toast.success("Call notes saved.");
  };

  const handleSaveManagerNotes = () => {
    updateManagerNotes(managerNotesDraft);
    toast.success("Manager notes saved.");
  };

  return (
    <div className="space-y-5">
      <NotesEditor
        title="Call Notes"
        icon={NotebookText}
        value={callNotesDraft}
        onChange={setCallNotesDraft}
        onSave={handleSaveCallNotes}
        disabled={!isRep}
        placeholder={
          isRep
            ? "Add your notes about how this call went..."
            : "No call notes yet."
        }
      />

      <Card className="border-none shadow-sm rounded-2xl bg-white">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-semibold text-[#1e3a5f] flex items-center gap-2">
            <FileText className="h-4 w-4" />
            Full Transcript
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          {call.analysis.transcriptWarning && (
            <div className="mb-4 flex items-start gap-2 rounded-lg bg-amber-50 p-3 text-amber-800">
              <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
              <p className="text-xs font-medium">
                {call.analysis.transcriptWarning}
              </p>
            </div>
          )}
          <div className="space-y-3">
            {lines.map((line, i) => {
              const match = line.match(/^([^:]+):\s*(.*)$/);
              const isRepLine = match ? match[1].trim().toLowerCase() === "rep" : false;
              const speaker = isRepLine ? call.salesperson : match ? match[1].trim() : call.client;
              const text = match ? match[2].trim() : line;

              return (
                <div key={i} className="flex gap-3">
                  <div
                    className={cn(
                      "h-7 w-7 rounded-full shrink-0 flex items-center justify-center text-[10px] font-bold",
                      isRepLine
                        ? "bg-[#1e3a5f] text-white"
                        : "bg-slate-200 text-slate-700"
                    )}
                  >
                    {speaker.split(" ")[0][0]}
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-semibold text-slate-900 mb-0.5">
                      {speaker}
                    </p>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      {text}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <NotesEditor
        title="Manager Notes"
        icon={StickyNote}
        value={managerNotesDraft}
        onChange={setManagerNotesDraft}
        onSave={handleSaveManagerNotes}
        disabled={isRep}
        placeholder={
          isRep
            ? "No manager notes yet."
            : "Add coaching notes, follow-up reminders, or context for this call..."
        }
      />
    </div>
  );
}

function AnalysisContent({ call }: { call: CallRecord }) {
  return (
    <div className="space-y-5">
      <Section title="Category Scores" icon={Target}>
        <div className="space-y-3">
          {call.analysis.categoryScores.map((cat) => (
            <div key={cat.name}>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-medium text-slate-600">
                  {cat.name}
                </span>
                <span className="text-xs font-bold text-slate-900">
                  {cat.score}/5
                </span>
              </div>
              <Progress
                value={(cat.score / 5) * 100}
                className="h-2 bg-slate-100"
              />
            </div>
          ))}
        </div>
      </Section>

      <div className="grid grid-cols-1 gap-5">
        <Section title="Strengths" icon={CheckCircle2} variant="success">
          <List items={call.analysis.strengths} />
        </Section>
        <Section title="Weaknesses" icon={XCircle} variant="danger">
          <List items={call.analysis.weaknesses} />
        </Section>
      </div>

      <div className="grid grid-cols-1 gap-5">
        <Section title="Missed Discovery Questions" icon={HelpCircle} variant="warning">
          <List items={call.analysis.missedDiscoveryQuestions} />
        </Section>
        <Section
          title="Missed Objection Opportunities"
          icon={MessageSquareWarning}
          variant="warning"
        >
          <List items={call.analysis.missedObjectionOpportunities} />
        </Section>
      </div>

      <Section title="What to Improve" icon={Lightbulb}>
        <p className="text-sm text-slate-700 leading-relaxed">
          {call.analysis.whatToImprove}
        </p>
      </Section>

      <Section title="What to Say Instead" icon={MessageSquareWarning}>
        <p className="text-sm text-slate-700 leading-relaxed">
          {call.analysis.whatToSayInstead}
        </p>
      </Section>

      <Section title="Recommended Coaching Action" icon={User}>
        <p className="text-sm text-slate-700 leading-relaxed">
          {call.analysis.recommendedCoachingAction}
        </p>
      </Section>

      <Section title="Practice Exercise" icon={Dumbbell}>
        <p className="text-sm text-slate-700 leading-relaxed">
          {call.analysis.practiceExercise}
        </p>
      </Section>

      <Section title="What To Do On Next Call" icon={CalendarArrowUp}>
        <p className="text-sm text-slate-700 leading-relaxed">
          {call.analysis.whatToDoOnNextCall}
        </p>
      </Section>

      <Section title="Missing Next Step" icon={AlertTriangle} variant="warning">
        <p className="text-sm text-slate-700 leading-relaxed">
          {call.analysis.missingNextStep}
        </p>
      </Section>

      <div className="flex items-center gap-2 rounded-xl bg-[#1e3a5f]/5 p-4">
        <ShieldCheck className="h-5 w-5 text-[#1e3a5f]" />
        <p className="text-xs text-[#1e3a5f] font-medium">
          Analysis Confidence: {call.analysis.analysisConfidence}%
        </p>
      </div>
    </div>
  );
}