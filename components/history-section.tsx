import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BookOpen, Shield, Users, Leaf } from "lucide-react"

export function HistorySection() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-8 text-center font-serif text-3xl font-bold text-foreground md:text-4xl">
            A História da ONU
          </h2>
          
          <div className="mb-12 space-y-6 text-muted-foreground leading-relaxed">
            <p>
              A <strong className="text-foreground">Organização das Nações Unidas (ONU)</strong> foi fundada em 
              <strong className="text-foreground"> 24 de outubro de 1945</strong>, logo após o fim da Segunda Guerra 
              Mundial. Nasceu da necessidade urgente de criar um organismo internacional capaz de prevenir conflitos 
              e promover a cooperação entre os países do mundo.
            </p>
            
            <p>
              A ONU surgiu para substituir a Liga das Nações, que havia falhado em evitar a Segunda Guerra Mundial. 
              Seus fundadores tinham uma visão ambiciosa: criar um mundo onde as nações pudessem resolver suas 
              diferenças através do diálogo, não da guerra.
            </p>
            
            <p>
              O documento fundador da ONU, a <strong className="text-foreground">Carta das Nações Unidas</strong>, 
              foi assinado por 51 países em São Francisco, Estados Unidos. Hoje, a organização conta com 
              <strong className="text-foreground"> 193 Estados-membros</strong>, representando praticamente todas 
              as nações do planeta.
            </p>
          </div>

          <h3 className="mb-6 text-center font-serif text-2xl font-bold text-foreground">
            Para Que Foi Criada
          </h3>

          <div className="grid gap-6 md:grid-cols-2">
            <Card className="border-border bg-card">
              <CardHeader className="pb-2">
                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-lg text-card-foreground">Manter a Paz</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Prevenir conflitos armados e resolver disputas internacionais de forma pacífica, 
                  promovendo a segurança coletiva entre as nações.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardHeader className="pb-2">
                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-lg text-card-foreground">Direitos Humanos</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Proteger e promover os direitos humanos fundamentais de todas as pessoas, 
                  independentemente de raça, sexo, idioma ou religião.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardHeader className="pb-2">
                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <BookOpen className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-lg text-card-foreground">Cooperação Internacional</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Fomentar a cooperação entre os países em questões econômicas, sociais, culturais 
                  e humanitárias.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardHeader className="pb-2">
                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Leaf className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-lg text-card-foreground">Desenvolvimento Sustentável</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Promover o desenvolvimento econômico e social equilibrado, protegendo o meio 
                  ambiente para as gerações futuras.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
