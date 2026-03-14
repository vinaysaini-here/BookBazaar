import { NextResponse } from "next/server";
import { createOrderAction } from "@/actions/order";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const body = await request.json();
  const result = await createOrderAction(body);

  return NextResponse.json(result, { status: 201 });
}
