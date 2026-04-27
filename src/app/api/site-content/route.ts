import { NextRequest, NextResponse } from "next/server";
import { getSiteContent, saveSiteContent } from "@/lib/site-content";
import { SiteContent } from "@/lib/content";
import { ADMIN_COOKIE_NAME, isValidAdminSession } from "@/lib/admin-auth";

export async function GET() {
  const content = await getSiteContent();
  return NextResponse.json({ content });
}

export async function POST(request: NextRequest) {
  const cookieValue = request.cookies.get(ADMIN_COOKIE_NAME)?.value;
  if (!isValidAdminSession(cookieValue)) {
    return NextResponse.json(
      { message: "Nao autorizado. Faca login no painel admin." },
      { status: 401 },
    );
  }

  const body = (await request.json()) as { content?: SiteContent };

  if (!body.content) {
    return NextResponse.json(
      { message: "Conteudo invalido para salvar." },
      { status: 400 },
    );
  }

  const result = await saveSiteContent(body.content);
  if (!result.ok) {
    return NextResponse.json({ message: result.message }, { status: 500 });
  }

  return NextResponse.json({ message: result.message });
}
