import { notFound } from "next/navigation"
import { getCountryByCode, allCountries } from "@/lib/countries-data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, MapPin, Calendar, Users } from "lucide-react"
import Link from "next/link"
import { cookies } from "next/headers"
import { CountryPosts } from "@/components/country-posts"

export function generateStaticParams() {
  return allCountries.map((country) => ({
    code: country.code,
  }))
}

export const dynamic = "force-dynamic"

export default async function CountryPage({
  params,
}: {
  params: Promise<{ code: string }>
}) {
  const { code } = await params
  const country = getCountryByCode(code)

  if (!country) {
    notFound()
  }

  // Verificar sessão
  const cookieStore = await cookies()
  const sessionCookie = cookieStore.get("country_session")
  let session = null
  let isOwner = false

  if (sessionCookie) {
    try {
      session = JSON.parse(sessionCookie.value)
      isOwner = session.countryCode === code
    } catch {
      // Invalid session
    }
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Header da página */}
      <section className="bg-primary py-8 text-primary-foreground">
        <div className="container mx-auto px-4">
          <Link 
            href="/paises" 
            className="mb-4 inline-flex items-center gap-2 text-sm text-primary-foreground/80 transition-colors hover:text-primary-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar para lista de países
          </Link>
          <div className="flex items-center justify-between">
            <h1 className="font-serif text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
              {country.name}
            </h1>
            {session ? (
              <div className="flex items-center gap-4">
                <span className="text-sm text-primary-foreground/80">
                  Logado como: {session.countryName}
                </span>
                <LogoutButton />
              </div>
            ) : (
              <Link
                href="/login"
                className="rounded-md bg-primary-foreground/10 px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-foreground/20"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Conteúdo principal */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Bandeira à esquerda */}
            <div className="flex items-start justify-center">
              <div className="overflow-hidden rounded-lg border-4 border-border bg-card shadow-xl">
                <img
                  src={`https://flagcdn.com/w640/${country.code}.png`}
                  alt={`Bandeira de ${country.name}`}
                  className="h-auto w-full max-w-md object-contain"
                />
              </div>
            </div>

            {/* Informações à direita */}
            <div className="space-y-6">
              {/* Representantes políticos */}
              <Card className="border-border bg-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 font-serif text-xl text-card-foreground">
                    <Users className="h-5 w-5 text-primary" />
                    Principais Representantes Políticos
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-4">
                    {country.representatives.map((rep, index) => (
                      <li 
                        key={index}
                        className="border-b border-border pb-4 last:border-0 last:pb-0"
                      >
                        <p className="font-semibold text-card-foreground">
                          {rep.name}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {rep.role}
                        </p>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Informações adicionais */}
              <Card className="border-border bg-card">
                <CardHeader>
                  <CardTitle className="font-serif text-xl text-card-foreground">
                    Informações Gerais
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                      <MapPin className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Continente</p>
                      <p className="font-semibold text-card-foreground">{country.continent}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                      <Calendar className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Membro da ONU desde</p>
                      <p className="font-semibold text-card-foreground">{country.joinedUN}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Link para site oficial */}
              <a
                href={country.governmentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center rounded-lg bg-primary px-6 py-3 font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Visitar Site Oficial do Governo
              </a>
            </div>
          </div>

          {/* Seção de Postagens */}
          <div className="mt-12">
            <CountryPosts countryCode={code} isOwner={isOwner} countryName={country.name} />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-muted py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Site informativo sobre a ONU. Este não é um site oficial das Nações Unidas.
          </p>
        </div>
      </footer>
    </main>
  )
}

function LogoutButton() {
  async function handleLogout() {
    "use server"
    const cookieStore = await cookies()
    cookieStore.delete("country_session")
  }

  return (
    <form action={handleLogout}>
      <button
        type="submit"
        className="rounded-md bg-primary-foreground/10 px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-foreground/20"
      >
        Sair
      </button>
    </form>
  )
}
