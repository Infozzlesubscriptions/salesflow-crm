import { defineHandler } from "nitro";
import { readBody, createError, getRouterParam } from "nitro/h3";
import {
  setConnectionCredentials,
  isValidService,
} from "../../../../utils/connections";
import type { ConnectRequest } from "../../../../src/types/connection";

export default defineHandler(async (event) => {
  const serviceParam = getRouterParam(event, "service");
  if (!serviceParam || !isValidService(serviceParam)) {
    throw createError({ statusCode: 400, statusMessage: "Invalid service" });
  }

  const body = await readBody<ConnectRequest>(event);
  if (!body?.credentials || Object.keys(body.credentials).length === 0) {
    throw createError({
      statusCode: 400,
      statusMessage: "Credentials are required",
    });
  }

  // Simulate a secure credential validation handshake.
  await new Promise((resolve) => setTimeout(resolve, 600));

  const status = setConnectionCredentials(serviceParam, body.credentials);
  return { ...status, message: "Connected successfully." };
});
