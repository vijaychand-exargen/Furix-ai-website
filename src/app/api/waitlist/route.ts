import { NextRequest, NextResponse } from "next/server";
import { writeFile, readFile } from "fs/promises";
import { join } from "path";

const WAITLIST_FILE = join(process.cwd(), "waitlist.json");

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json();

    if (!email || typeof email !== "string" || !email.includes("@")) {
      return NextResponse.json(
        { error: "Valid email required" },
        { status: 400 }
      );
    }

    // Simple file-based storage for prototype
    let entries: string[] = [];
    try {
      const data = await readFile(WAITLIST_FILE, "utf-8");
      entries = JSON.parse(data);
    } catch {
      // File doesn't exist yet
    }

    if (!entries.includes(email)) {
      entries.push(email);
      await writeFile(WAITLIST_FILE, JSON.stringify(entries, null, 2));
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
