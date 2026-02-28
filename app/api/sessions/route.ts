import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";
import type { CreateSessionPayload } from "@/lib/types";

export async function POST(request: NextRequest) {
  try {
    const body: CreateSessionPayload = await request.json();
    const { anonymousId, language, topic, level } = body;

    if (!anonymousId || !language || !topic || !level) {
      return NextResponse.json(
        { error: "Missing required fields: anonymousId, language, topic, level" },
        { status: 400 }
      );
    }

    const db = await getDb();
    const now = new Date().toISOString();

    const result = await db.collection("sessions").insertOne({
      anonymousId,
      language,
      topic,
      level,
      transcript: [],
      status: "active",
      createdAt: now,
      updatedAt: now,
      durationSeconds: null,
    });

    return NextResponse.json({ sessionId: result.insertedId.toString() }, { status: 201 });
  } catch (error) {
    console.error("Error creating session:", error);
    return NextResponse.json({ error: "Failed to create session" }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const anonymousId = searchParams.get("anonymousId");

    if (!anonymousId) {
      return NextResponse.json(
        { error: "Missing anonymousId query parameter" },
        { status: 400 }
      );
    }

    const db = await getDb();
    const sessions = await db
      .collection("sessions")
      .find({ anonymousId })
      .sort({ createdAt: -1 })
      .limit(50)
      .toArray();

    const formatted = sessions.map((s) => ({
      ...s,
      _id: s._id.toString(),
    }));

    return NextResponse.json(formatted);
  } catch (error) {
    console.error("Error fetching sessions:", error);
    return NextResponse.json({ error: "Failed to fetch sessions" }, { status: 500 });
  }
}
