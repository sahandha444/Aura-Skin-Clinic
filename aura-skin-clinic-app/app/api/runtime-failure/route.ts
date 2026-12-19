import { connection } from "next/server";

export async function GET() {
  await connection();

  if (process.env.VERCEL_ENV !== "preview") {
    return new Response(null, { status: 404 });
  }

  throw new Error("Intentional runtime failure for Vercel preview testing");
}
