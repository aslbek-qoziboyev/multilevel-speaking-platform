import { NextResponse } from "next/server";
import { EXAM_SETS } from "@/data/examSets";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  if (id) {
    const found = EXAM_SETS.find((s) => s.id === id);
    if (!found) {
      return NextResponse.json({ error: "Exam set not found" }, { status: 404 });
    }
    return NextResponse.json(found);
  }

  return NextResponse.json(EXAM_SETS);
}
