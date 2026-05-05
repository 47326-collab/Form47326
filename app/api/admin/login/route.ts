import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const user = process.env.ADMIN_USER;
    const pass = process.env.ADMIN_PASS;
    const secret = process.env.ADMIN_SECRET;

    if (!user || !pass || !secret) {
      return NextResponse.json(
        { error: "Admin not configured" },
        { status: 500 },
      );
    }

    if (body.username === user && body.password === pass) {
      const res = NextResponse.json({ ok: true });
      // set httpOnly cookie
      res.cookies.set({
        name: "admin_token",
        value: secret,
        httpOnly: true,
        path: "/",
        sameSite: "lax",
      });
      return res;
    }

    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
  } catch (e) {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
