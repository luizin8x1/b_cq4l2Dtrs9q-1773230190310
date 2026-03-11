import { createClient } from "@/lib/supabase/server"
import { cookies } from "next/headers"
import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const { countryCode, password } = await request.json()

    if (!countryCode || !password) {
      return NextResponse.json(
        { error: "País e senha são obrigatórios" },
        { status: 400 }
      )
    }

    const supabase = await createClient()

    const { data: account, error } = await supabase
      .from("country_accounts")
      .select("*")
      .eq("country_code", countryCode)
      .single()

    if (error || !account) {
      return NextResponse.json(
        { error: "País não encontrado" },
        { status: 404 }
      )
    }

    if (account.password_hash !== password) {
      return NextResponse.json(
        { error: "Senha incorreta" },
        { status: 401 }
      )
    }

    // Criar sessão via cookie
    const cookieStore = await cookies()
    cookieStore.set("country_session", JSON.stringify({
      countryCode: account.country_code,
      countryName: account.country_name,
    }), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7, // 7 dias
      path: "/",
    })

    return NextResponse.json({
      success: true,
      country: {
        code: account.country_code,
        name: account.country_name,
      },
    })
  } catch {
    return NextResponse.json(
      { error: "Erro interno do servidor" },
      { status: 500 }
    )
  }
}
