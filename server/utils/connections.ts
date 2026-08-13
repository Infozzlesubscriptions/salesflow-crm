import type {
  ConnectionService,
  ConnectionStatus,
  ConnectionCredentials,
} from "../../src/types/connection";

interface StoredConnection {
  connected: boolean;
  credentials: ConnectionCredentials;
  lastConnectedAt: string | null;
}

// In-memory credential vault. In production this should be replaced with
// a secrets manager, encrypted database column, or environment-backed store.
const connectionStore: Record<ConnectionService, StoredConnection> = {
  hubspot: {
    connected: false,
    credentials: {},
    lastConnectedAt: null,
  },
  openrouter: {
    connected: false,
    credentials: {},
    lastConnectedAt: null,
  },
  supabase: {
    connected: false,
    credentials: {},
    lastConnectedAt: null,
  },
};

export function getConnectionStatus(
  service: ConnectionService
): ConnectionStatus {
  const conn = connectionStore[service];
  return {
    service,
    connected: conn.connected,
    lastConnectedAt: conn.lastConnectedAt,
  };
}

export function getAllConnectionStatuses(): ConnectionStatus[] {
  return (Object.keys(connectionStore) as ConnectionService[]).map((s) =>
    getConnectionStatus(s)
  );
}

export function setConnectionCredentials(
  service: ConnectionService,
  credentials: ConnectionCredentials
): ConnectionStatus {
  const now = new Date().toISOString();
  connectionStore[service] = {
    connected: true,
    credentials,
    lastConnectedAt: now,
  };
  return getConnectionStatus(service);
}

export function clearConnectionCredentials(
  service: ConnectionService
): ConnectionStatus {
  connectionStore[service] = {
    connected: false,
    credentials: {},
    lastConnectedAt: null,
  };
  return getConnectionStatus(service);
}

export function getConnectionCredentials(
  service: ConnectionService
): ConnectionCredentials {
  return connectionStore[service]?.credentials || {};
}

export function isValidService(value: string): value is ConnectionService {
  return ["hubspot", "openrouter", "supabase"].includes(value);
}
