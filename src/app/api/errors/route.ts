import { z } from "zod";

const MAX_BYTES = 6_000;
const report = z.object({
  source: z.string().max(60),
  message: z.string().max(600),
  stack: z.string().max(3_000).default(""),
  page: z.string().max(120).default(""),
});

export async function POST(request: Request): Promise<Response> {
  const body = await request.text();
  if (body.length > MAX_BYTES) return new Response(null, { status: 413 });
  let payload: unknown;
  try {
    payload = JSON.parse(body);
  } catch {
    return new Response(null, { status: 400 });
  }
  const parsed = report.safeParse(payload);
  if (!parsed.success) return new Response(null, { status: 400 });
  console.error(JSON.stringify({ type: "client-error", ...parsed.data }));
  return new Response(null, { status: 204 });
}
