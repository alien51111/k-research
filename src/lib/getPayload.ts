import payload from "payload";
import type { Payload } from "payload";
import config from "../../payload.config";

export const getPayloadClient = async (): Promise<Payload> => {
  if (!process.env.PAYLOAD_SECRET) {
    throw new Error("PAYLOAD_SECRET is required");
  }

  try {
    try {
      return payload;
    } catch {
      await payload.init({
        config,
      });
      return payload;
    }
  } catch (error) {
    console.error("Error in getPayloadClient:", error);
    throw error;
  }
};
