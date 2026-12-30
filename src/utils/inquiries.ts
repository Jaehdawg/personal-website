export const inquiries = {
  general: {
    subject: "General inquiry",
    title: "Get in touch",
    intro: "Tell me how I can help.",
    message: "Message",
    button: "Send message",
    fields: [],
  },
  speaking: {
    subject: "Speaking inquiry",
    title: "Invite Matt to speak",
    intro: "Tell me about your event and what you want people to take away.",
    message: "What should attendees take away?",
    button: "Send speaking inquiry",
    fields: [
      { id: "event", label: "Event or organization", limit: 160 },
      { id: "date", label: "Event date or timeframe", limit: 100 },
      { id: "audience", label: "Who will be in the audience?", limit: 300 },
    ],
  },
  founder: {
    subject: "Founder advice",
    title: "Ask about founder advice",
    intro:
      "No pitch deck needed. Tell me where you could use a second opinion.",
    message: "What decision are you stuck on?",
    button: "Send founder inquiry",
    fields: [
      { id: "company", label: "What are you building?", limit: 400 },
      { id: "tried", label: "What have you already tried?", limit: 600 },
    ],
  },
} as const;

export type InquiryKind = keyof typeof inquiries;

export function validateInquiry(body: unknown) {
  if (!body || typeof body !== "object" || Array.isArray(body)) return null;
  const input = body as Record<string, unknown>;
  const kind = input.kind === undefined ? "general" : input.kind;
  if (kind !== "general" && kind !== "speaking" && kind !== "founder")
    return null;
  const field = (key: string, max: number) => {
    const value = input[key];
    return typeof value === "string" &&
      value.trim() &&
      value.trim().length <= max
      ? value.trim()
      : null;
  };
  const name = field("name", 120);
  const email = field("email", 254);
  const message = field("message", 3000);
  const phone =
    input.phone === undefined || input.phone === "" ? "" : field("phone", 60);
  if (
    !name ||
    !email ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !message ||
    phone === null
  )
    return null;
  const details: string[] = [];
  for (const spec of inquiries[kind].fields) {
    const value = field(spec.id, spec.limit);
    if (!value) return null;
    details.push(`${spec.label}: ${value}`);
  }
  return {
    name,
    email,
    phone,
    message: `[${inquiries[kind].subject}]\n${[...details, message].join(
      "\n\n"
    )}`,
  };
}
