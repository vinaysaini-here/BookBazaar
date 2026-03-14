import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { connectToDatabase } from "@/database/mongoose";
import { registerSchema } from "@/lib/validations";
import { User } from "@/models";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = registerSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid signup data" }, { status: 400 });
  }

  await connectToDatabase();

  const existing = await User.findOne({ email: parsed.data.email });

  if (existing) {
    return NextResponse.json({ error: "Email already registered" }, { status: 409 });
  }

  const passwordHash = await bcrypt.hash(parsed.data.password, 12);
  const user = await User.create({
    name: parsed.data.name,
    email: parsed.data.email,
    passwordHash,
    roles: ["buyer"]
  });

  return NextResponse.json(
    {
      success: true,
      user: {
        id: user._id.toString(),
        email: user.email,
        name: user.name
      }
    },
    { status: 201 }
  );
}
