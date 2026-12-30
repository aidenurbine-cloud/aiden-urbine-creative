// posts a site form to /api/send
export type SendResult = { ok: boolean; sent?: boolean; fallback?: boolean; error?: string };

export async function send(data: Record<string, FormDataEntryValue | string>): Promise<SendResult> {
  try {
    const r = await fetch("/api/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return (await r.json()) as SendResult;
  } catch {
    return { ok: false, fallback: true };
  }
}

export const mailto = (to: string, subject: string, body: string) =>
  `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
