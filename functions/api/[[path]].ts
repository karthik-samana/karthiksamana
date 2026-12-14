// Cloudflare Pages Function: forwards /api/* to the portfolio Worker over a service binding,
// so the contact handler and its secrets live in one place (worker/index.ts).
interface Env {
  API: Fetcher;
}

export const onRequest: PagesFunction<Env> = ({ request, env }) => env.API.fetch(request);
