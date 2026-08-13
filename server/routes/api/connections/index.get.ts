import { defineHandler } from "nitro";
import { getAllConnectionStatuses, isValidService } from "../../../utils/connections";
import { useRuntimeConfig } from "nitro";

export default defineHandler(async () => {
  const statuses = getAllConnectionStatuses();

  // Simulate pre-configured env-based connections for demo purposes.
  // Secrets are read server-side only and never sent to the client.
  const config = useRuntimeConfig();
  const envFlags: Record<string, string | undefined> = {
    hubspot: config.hubspotAccessToken as string | undefined,
    openrouter: config.openrouterApiKey as string | undefined,
    supabase: config.supabaseServiceKey as string | undefined,
  };

  return statuses.map((status) => {
    const hasEnvCredential = Boolean(envFlags[status.service]);
    return {
      ...status,
      connected: status.connected || hasEnvCredential,
      message: hasEnvCredential
        ? "Connected via server environment variable."
        : undefined,
    };
  });
});
