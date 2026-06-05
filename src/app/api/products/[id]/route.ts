import { NextResponse } from "next/server";

export async function GET(_request: Request, { params }: { params: { id: string } }) {
  return NextResponse.json({ product: null, id: params.id });
}

export async function PUT() {
  return NextResponse.json({ message: "Update product endpoint" }, { status: 501 });
}

export async function DELETE() {
  return NextResponse.json({ message: "Delete product endpoint" }, { status: 501 });
}
