export type ConnectionService = "hubspot" | "openrouter" | "supabase";

export interface ConnectionStatus {
  service: ConnectionService;
  connected: boolean;
  lastConnectedAt: string | null;
  message?: string;
}

export interface ConnectionCredentials {
  apiKey?: string;
  token?: string;
  url?: string;
}

export interface ConnectRequest {
  credentials: ConnectionCredentials;
}

export interface ConnectionTestResult {
  service: ConnectionService;
  success: boolean;
  message: string;
}

export const CONNECTION_SERVICES: {
  id: ConnectionService;
  name: string;
  description: string;
  credentialLabel: string;
  credentialPlaceholder: string;
  supportsUrl: boolean;
}[] = [
  {
    id: "hubspot",
    name: "HubSpot",
    description: "Sync calls, contacts, and engagement data from HubSpot.",
    credentialLabel: "Private App Access Token",
    credentialPlaceholder: "pat-na1-...",
    supportsUrl: false,
  },
  {
    id: "openrouter",
    name: "OpenRouter",
    description: "Power AI analysis and call scoring with OpenRouter.",
    credentialLabel: "API Key",
    credentialPlaceholder: "sk-or-v1-...",
    supportsUrl: false,
  },
  {
    id: "supabase",
    name: "Supabase",
    description: "Store transcripts, analysis, and manager notes in Supabase.",
    credentialLabel: "Service Role Key",
    credentialPlaceholder: "eyJhbG...",
    supportsUrl: true,
  },
];
