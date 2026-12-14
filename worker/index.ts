import { normalizeContact, validateContact, type ContactField } from "../src/lib/contact";

interface Env {
  CONTACT_TO_EMAIL: string;
  CONTACT_FROM_EMAIL: string;
  RESEND_API_KEY?: string;
  TURNSTILE_SECRET_KEY?: string;
  /** "true" skips the Resend call and logs instead. For local testing only. */
  CONTACT_DRY_RUN?: string;
  /** Optional Todoist API token; each message becomes a task due today. */
  TODOIST_API_TOKEN?: string;
}

type Message = { name: string; email: string; message: string };

const preview = (text: string, max: number) => (text.length > max ? `${text.slice(0, max - 1)}…` : text);

// Best-effort extra notification. Failures are logged and never affect the visitor's response.
async function createTodo(env: Env, msg: Message): Promise<void> {
  if (!env.TODOIST_API_TOKEN) return;
  try {
    const r = await fetch("https://api.todoist.com/api/v1/tasks", {
      method: "POST",
      headers: { Authorization: `Bearer ${env.TODOIST_API_TOKEN}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        content: `Reply to ${msg.name} (portfolio)`,
        description: `${msg.email}\n\n${preview(msg.message, 1500)}`,
        due_string: "today",
        priority: 4,
      }),
    });
    if (!r.ok) throw new Error(`todoist ${r.status}`);
  } catch (err) {
    console.error("Todoist task failed", String(err));
  }
}

const MAX_BODY_BYTES = 16_000;

const json = (body: unknown, status = 200, headers: Record<string, string> = {}) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      ...headers,
    },
  });

async function verifyTurnstile(token: string, secret: string, ip: string | null): Promise<boolean> {
  const form = new FormData();
  form.append("secret", secret);
  form.append("response", token);
  if (ip) form.append("remoteip", ip);
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body: form });
  if (!res.ok) return false;
  const outcome = (await res.json()) as { success?: boolean };
  return outcome.success === true;
}

async function handleContact(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
  if (request.method !== "POST") return json({ error: "Send the form with POST." }, 405, { Allow: "POST" });

  const origin = request.headers.get("Origin");
  if (origin && origin !== new URL(request.url).origin) {
    return json({ error: "Messages can only be sent from this site." }, 403);
  }
  if (!request.headers.get("Content-Type")?.includes("application/json")) {
    return json({ error: "Send the form as JSON." }, 415);
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) return json({ error: "That message is too long to send." }, 413);

  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw);
  } catch {
    return json({ error: "The form data could not be read. Reload the page and try again." }, 400);
  }

  // Honeypot: real visitors never see or fill this field. Pretend success so bots don't retry.
  if (typeof body.website === "string" && body.website.trim() !== "") return json({ ok: true });

  const input = normalizeContact(body as Partial<Record<ContactField, unknown>>);
  const fieldErrors = validateContact(input);
  if (Object.keys(fieldErrors).length > 0) {
    return json({ error: "Check the highlighted fields.", fieldErrors }, 422);
  }

  if (!env.TURNSTILE_SECRET_KEY) {
    console.error("TURNSTILE_SECRET_KEY is not set");
    return json({ error: "The form is not set up yet. Email me directly instead." }, 500);
  }
  const token = typeof body.turnstileToken === "string" ? body.turnstileToken : "";
  if (!token || !(await verifyTurnstile(token, env.TURNSTILE_SECRET_KEY, request.headers.get("CF-Connecting-IP")))) {
    return json({ error: "The spam check did not pass. Reload the page and try again." }, 403);
  }

  ctx.waitUntil(createTodo(env, input));

  if (env.CONTACT_DRY_RUN === "true") {
    console.log("[dry run] contact message", { from: input.email, name: input.name, length: input.message.length });
    return json({ ok: true });
  }

  if (!env.RESEND_API_KEY) {
    console.error("RESEND_API_KEY is not set");
    return json({ error: "The form is not set up yet. Email me directly instead." }, 500);
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: env.CONTACT_FROM_EMAIL,
      to: [env.CONTACT_TO_EMAIL],
      reply_to: input.email,
      subject: `Portfolio message from ${input.name}`,
      text: `${input.message}\n\n--\n${input.name} <${input.email}>\nSent from the contact form on your portfolio.`,
    }),
  });

  if (!res.ok) {
    console.error("Resend failed", res.status, await res.text());
    return json({ error: "The message could not be sent right now. Email me directly instead." }, 502);
  }

  return json({ ok: true });
}

export default {
  async fetch(request, env, ctx) {
    const { pathname } = new URL(request.url);
    if (pathname === "/api/contact") return handleContact(request, env, ctx);
    return json({ error: "Not found." }, 404);
  },
} satisfies ExportedHandler<Env>;
