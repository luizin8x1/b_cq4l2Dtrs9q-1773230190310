import { cookies } from "next/headers"
import { NextResponse } from "next/server"

export async function GET() {
  const cookieStore = await cookies()
  const sessionCookie = cookieStore.get("country_session")

  if (!sessionCookie) {
    return NextResponse.json({ session: null })
  }

  try {
    const session = JSON.parse(sessionCookie.value)
    return NextResponse.json({ session })
  } catch {
    return NextResponse.json({ session: null })
  }
}
