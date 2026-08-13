export type CallDirection = "Inbound" | "Outbound";

export type CallStatus = "Completed" | "No Answer" | "Voicemail" | "Canceled";

export type CallOutcome =
  | "Demo Scheduled"
  | "Proposal Sent"
  | "Closed Won"
  | "Closed Lost"
  | "Follow Up"
  | "Not Interested"
  | "Qualifying";

export type PipelineStage =
  | "Prospecting"
  | "Discovery"
  | "Demo"
  | "Proposal"
  | "Negotiation"
  | "Closed Won"
  | "Closed Lost";

export type Sentiment = "Positive" | "Neutral" | "Mixed" | "Negative";

export type BuyerIntent = "High" | "Medium" | "Low";

export type DealRisk = "Low" | "Medium" | "High" | "Critical";

export interface CategoryScore {
  name: string;
  score: number; // 0-5
}

export interface AiAnalysis {
  overallScore: number; // 0-100
  categoryScores: CategoryScore[];
  strengths: string[];
  weaknesses: string[];
  missedDiscoveryQuestions: string[];
  missedObjectionOpportunities: string[];
  buyerIntent: BuyerIntent;
  sentiment: Sentiment;
  dealRisk: DealRisk;
  missingNextStep: string;
  whatToImprove: string;
  whatToSayInstead: string;
  recommendedCoachingAction: string;
  practiceExercise: string;
  whatToDoOnNextCall: string;
  analysisConfidence: number; // 0-100
  transcriptWarning?: string;
}

export interface CallRecord {
  id: string;
  dateTime: string; // ISO string
  salesperson: string;
  client: string;
  company: string;
  direction: CallDirection;
  status: CallStatus;
  outcome: CallOutcome;
  durationSeconds: number;
  deal: string;
  pipeline: string;
  stage: PipelineStage;
  aiScore: number;
  transcript: string;
  analysis: AiAnalysis;
  // HubSpot-ready contact fields
  phoneNumber: string;
  email: string;
  countryRegion: string;
  recordId: string;
  recordingUrl: string;
  callNotes: string;
}
