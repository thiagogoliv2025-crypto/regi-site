import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  getAdminCredentials,
  getSessionToken,
} from "@/lib/admin-auth";

type LoginBody = {
  username?: string;
  password?: string;
};

export async function POST(request: Request) {
  const body = (await request.json()) as LoginBody;
  const credentials = getAdminCredentials();

  if (
    body.username !== credentials.username ||
    body.password !== credentials.password
  ) {
    return NextResponse.json(
      { message: "Usuario ou senha invalidos." },
      { status: 401 },
    );
  }

  const response = NextResponse.json({ message: "Login realizado com sucesso." });
  response.cookies.set(ADMIN_COOKIE_NAME, getSessionToken(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 8,
  });

  return response;
}
