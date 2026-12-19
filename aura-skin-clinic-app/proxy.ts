import { NextResponse } from "next/server";

export function proxy() {
  if (
    process.env.VERCEL_ENV === "preview" &&
    process.env.VERCEL_GIT_COMMIT_REF === "runtime-failure-preview"
  ) {
    throw new Error("Intentional site-wide runtime failure for Vercel preview testing");
  }

  return NextResponse.next();
}
