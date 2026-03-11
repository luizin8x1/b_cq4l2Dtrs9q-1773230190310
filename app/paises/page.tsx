import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { allCountries } from "@/lib/countries-data"
import Link from "next/link"

export default function PaisesPage() {
  return (
    <main className="min-h-screen bg-background">
      <section className="bg-primary py-16 text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h1 className="mb-4 font-serif text-4xl font-bold tracking-tight md:text-5xl">
            Países Membros
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-primary-foreground/80">
            A ONU conta atualmente com 193 Estados-membros, representando praticamente 
            todas as nações reconhecidas do mundo.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="mb-8 grid grid-cols-2 gap-4 md:grid-cols-4">
            <Card className="border-border bg-card text-center">
              <CardHeader className="pb-2">
                <CardTitle className="text-3xl font-bold text-primary">193</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">Estados-membros</p>
              </CardContent>
            </Card>
            <Card className="border-border bg-card text-center">
              <CardHeader className="pb-2">
                <CardTitle className="text-3xl font-bold text-primary">51</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">Membros fundadores</p>
              </CardContent>
            </Card>
            <Card className="border-border bg-card text-center">
              <CardHeader className="pb-2">
                <CardTitle className="text-3xl font-bold text-primary">1945</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">Ano de fundação</p>
              </CardContent>
            </Card>
            <Card className="border-border bg-card text-center">
              <CardHeader className="pb-2">
                <CardTitle className="text-3xl font-bold text-primary">5</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">Membros permanentes</p>
              </CardContent>
            </Card>
          </div>

          <h2 className="mb-6 font-serif text-2xl font-bold text-foreground">
            Lista de Países
          </h2>

          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {allCountries.map((country) => (
              <Link 
                key={country.code} 
                href={`/pais/${country.code}`}
                className="group"
              >
                <Card className="h-full border-border bg-card transition-all hover:shadow-lg hover:border-primary/50">
                  <CardContent className="p-4">
                    <div className="mb-3 flex items-center gap-3">
                      <img
                        src={`https://flagcdn.com/w80/${country.code}.png`}
                        alt={`Bandeira de ${country.name}`}
                        className="h-8 w-auto rounded shadow-sm"
                      />
                      <h3 className="font-semibold text-card-foreground group-hover:text-primary transition-colors">
                        {country.name}
                      </h3>
                    </div>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>Membro desde {country.joinedUN}</span>
                      <span className="rounded-full bg-primary/10 px-2 py-0.5 text-primary">
                        {country.continent}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>

          <div className="mt-12 rounded-lg bg-muted p-6 text-center">
            <p className="text-muted-foreground">
              Esta é uma lista parcial dos países membros da ONU. Para ver a lista completa, 
              visite o{" "}
              <a 
                href="https://news.un.org/pt/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="font-medium text-primary underline underline-offset-4 hover:text-primary/80"
              >
                site oficial das Nações Unidas
              </a>.
            </p>
          </div>
        </div>
      </section>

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
