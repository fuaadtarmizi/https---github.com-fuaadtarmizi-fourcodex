import type { ConsultantResponse } from "../types";

export async function getProjectConsultation(
  businessPrompt: string
): Promise<ConsultantResponse | null> {
  try {
    const r = await fetch("/api/consult", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ businessPrompt }),
    });

    if (!r.ok) {
      console.error("API error:", await r.text());
      return null;
    }

    return (await r.json()) as ConsultantResponse;
  } catch (e) {
    console.error(e);
    return null;
  }
}
