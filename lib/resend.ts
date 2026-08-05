import { Resend } from "resend";

// Lazy client so we don't construct Resend at import time (the API key may not
// be set during a static build). Only created once a request actually needs it.
let client: Resend | null = null;

export function getResend(): Resend {
  if (!client) {
    client = new Resend(process.env.RESEND_API_KEY);
  }
  return client;
}