import { createClient } from "@/lib/supabase/server"
import { cookies } from "next/headers"
import { NextResponse } from "next/server"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const countryCode = searchParams.get("countryCode")

  if (!countryCode) {
    return NextResponse.json(
      { error: "Country code is required" },
      { status: 400 }
    )
  }

  const supabase = await createClient()

  const { data: posts, error } = await supabase
    .from("country_posts")
    .select("*")
    .eq("country_code", countryCode)
    .order("created_at", { ascending: false })

  if (error) {
    return NextResponse.json(
      { error: "Erro ao buscar postagens" },
      { status: 500 }
    )
  }

  return NextResponse.json({ posts })
}

export async function POST(request: Request) {
  try {
    const cookieStore = await cookies()
    const sessionCookie = cookieStore.get("country_session")

    if (!sessionCookie) {
      return NextResponse.json(
        { error: "Não autorizado. Faça login primeiro." },
        { status: 401 }
      )
    }

    const session = JSON.parse(sessionCookie.value)
    const { title, content, countryCode } = await request.json()

    // Verificar se o usuário logado é o dono do país
    if (session.countryCode !== countryCode) {
      return NextResponse.json(
        { error: "Você só pode postar no seu próprio país" },
        { status: 403 }
      )
    }

    if (!title || !content) {
      return NextResponse.json(
        { error: "Título e conteúdo são obrigatórios" },
        { status: 400 }
      )
    }

    const supabase = await createClient()

    const { data: post, error } = await supabase
      .from("country_posts")
      .insert({
        country_code: countryCode,
        title,
        content,
      })
      .select()
      .single()

    if (error) {
      return NextResponse.json(
        { error: "Erro ao criar postagem" },
        { status: 500 }
      )
    }

    return NextResponse.json({ post })
  } catch {
    return NextResponse.json(
      { error: "Erro interno do servidor" },
      { status: 500 }
    )
  }
}
