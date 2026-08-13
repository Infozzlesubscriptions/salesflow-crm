import { defineHandler } from "nitro";
import { createError, getRouterParam } from "nitro/h3";
import {
  getConnectionCredentials,
  getConnectionStatus,
  isValidService,
} from "../../../../utils/connections";

export default defineHandler(async (event) => {
  const serviceParam = getRouterParam(event, "service");
  if (!serviceParam || !isValidService(serviceParam)) {
    throw createError({ statusCode: 400, statusMessage: "Invalid service" });
  }

  const status = getConnectionStatus(serviceParam);
  const credentials = getConnectionCredentials(serviceParam);

  if (!status.connected && Object.keys(credentials).length === 0) {
    return {
      service: serviceParam,
      success: false,
      message: "Not connected. Please connect the service first.",
    };
  }

  // Simulate an outbound API health check using the stored credential.
  await new Promise((resolve) => setTimeout(resolve, 800));

  return {
    service: serviceParam,
    success: true,
    message: "Connection test passed.",
  };
});
