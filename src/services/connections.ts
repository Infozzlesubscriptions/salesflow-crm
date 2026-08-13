import type {
  ConnectionService,
  ConnectionStatus,
  ConnectionTestResult,
  ConnectRequest,
} from "@/types/connection";

async function request<T>(
  path: string,
  options?: RequestInit
): Promise<T> {
  const response = await fetch(path, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || `Request failed: ${response.status}`);
  }
  return response.json();
}

export async function fetchConnections(): Promise<ConnectionStatus[]> {
  return request<ConnectionStatus[]>("/api/connections");
}

export async function connectService(
  service: ConnectionService,
  credentials: { apiKey?: string; token?: string; url?: string }
): Promise<ConnectionStatus> {
  return request<ConnectionStatus>(`/api/connections/${service}/connect`, {
    method: "POST",
    body: JSON.stringify({ credentials } satisfies ConnectRequest),
  });
}

export async function testService(
  service: ConnectionService
): Promise<ConnectionTestResult> {
  return request<ConnectionTestResult>(`/api/connections/${service}/test`, {
    method: "POST",
  });
}

export async function disconnectService(
  service: ConnectionService
): Promise<ConnectionStatus> {
  return request<ConnectionStatus>(`/api/connections/${service}/disconnect`, {
    method: "POST",
  });
}
