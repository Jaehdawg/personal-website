import { FormEvent, useState } from "react";
import { Meta } from "@/layouts/Meta";
import { inquiries, type InquiryKind } from "@/utils/inquiries";

export function InquiryForm({ kind }: { kind: InquiryKind }) {
  const spec = inquiries[kind];
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending" || status === "sent") return;
    const form = event.currentTarget;
    setStatus("sending");
    try {
      const response = await fetch("/api/submit/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...Object.fromEntries(new FormData(form)),
          kind,
        }),
      });
      if (!response.ok || (await response.json()).accepted !== true)
        throw new Error("Not accepted");
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }
  return (
    <main className="inquiry">
      <Meta title={`${spec.title} | Matt Jaeh`} description={spec.intro} />
      <div className="inquiry-wrap">
        <a href="/">← Matt Jaeh</a>
        <h1>{spec.title}</h1>
        <p>{spec.intro}</p>
        <form onSubmit={submit}>
          <label>
            Name{" "}
            <input name="name" autoComplete="name" required maxLength={120} />
          </label>
          <label>
            Email{" "}
            <input
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={254}
            />
          </label>
          {kind === "general" && (
            <label>
              Phone (optional){" "}
              <input
                name="phone"
                type="tel"
                autoComplete="tel"
                maxLength={60}
              />
            </label>
          )}
          {spec.fields.map((field) => (
            <label key={field.id}>
              {field.label}{" "}
              <input name={field.id} required maxLength={field.limit} />
            </label>
          ))}
          <label>
            {spec.message}{" "}
            <textarea name="message" required maxLength={3000} rows={5} />
          </label>
          <div hidden aria-hidden="true">
            <label>
              Leave blank{" "}
              <input name="website" autoComplete="off" tabIndex={-1} />
            </label>
          </div>
          <p className="inquiry-note">
            Please don’t include confidential information.{" "}
            <a href="/privacy.html">Privacy</a>
          </p>
          {status === "error" && (
            <p role="alert">
              Your message could not be sent. Your answers are still here;
              please try again.
            </p>
          )}
          {status === "sent" && (
            <p role="status">Thanks. Your message was sent.</p>
          )}
          <button
            type="submit"
            disabled={status === "sending" || status === "sent"}
          >
            {status === "sending" ? "Sending…" : spec.button}
          </button>
        </form>
      </div>
    </main>
  );
}
