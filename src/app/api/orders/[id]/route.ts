import { NextResponse } from "next/server";

export async function GET(_request: Request, { params }: { params: { id: string } }) {
  return NextResponse.json({ order: null, id: params.id });
}

export async function PUT() {
  return NextResponse.json({ message: "Update order endpoint" }, { status: 501 });
}
