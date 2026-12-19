import { NextResponse } from "next/server";

export function proxy() {
  if (process.env.VERCEL_ENV === "production") {
    throw new Error("Intentional site-wide production runtime failure");
  }

  return NextResponse.next();
}
