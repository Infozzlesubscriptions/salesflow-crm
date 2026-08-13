import { defineHandler } from "nitro";
import { createError, getRouterParam } from "nitro/h3";
import {
  clearConnectionCredentials,
  isValidService,
} from "../../../../utils/connections";

export default defineHandler(async (event) => {
  const serviceParam = getRouterParam(event, "service");
  if (!serviceParam || !isValidService(serviceParam)) {
    throw createError({ statusCode: 400, statusMessage: "Invalid service" });
  }

  const status = clearConnectionCredentials(serviceParam);
  return { ...status, message: "Disconnected successfully." };
});
