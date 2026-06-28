import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    message:
      "AI NPC: Отличная работа! Ты следуешь ценностям компании.",
  });
}