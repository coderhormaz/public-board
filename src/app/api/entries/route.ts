import { neon } from "@neondatabase/serverless";
import { NextResponse } from "next/server";

function db() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not set");
  return neon(url);
}

export async function GET() {
  try {
    const sql = db();
    const rows = await sql`
      SELECT id, name, address, created_at
      FROM public_entries
      ORDER BY created_at DESC
      LIMIT 100
    `;
    return NextResponse.json(rows);
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Failed to fetch entries" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = (body.name ?? "").trim().slice(0, 100);
    const address = (body.address ?? "").trim().slice(0, 500);

    if (!name || !address) {
      return NextResponse.json(
        { error: "Name and address are required" },
        { status: 400 }
      );
    }

    const sql = db();
    const [row] = await sql`
      INSERT INTO public_entries (name, address)
      VALUES (${name}, ${address})
      RETURNING id, name, address, created_at
    `;
    return NextResponse.json(row, { status: 201 });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Failed to save entry" },
      { status: 500 }
    );
  }
}
