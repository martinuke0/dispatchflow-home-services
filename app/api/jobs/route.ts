import { NextResponse } from "next/server";
import { getJobs, addJob } from "@/lib/store";

export async function GET() {
  return NextResponse.json(getJobs());
}

export async function POST(request: Request) {
  const body = await request.json();
  const job = addJob(body);
  return NextResponse.json(job, { status: 201 });
}
