import { NextResponse } from "next/server";
import tips from "../../../data/tips.json";

export function GET() {
  return NextResponse.json({ tips });
}
