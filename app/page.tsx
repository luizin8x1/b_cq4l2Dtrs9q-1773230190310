import { HeroSection } from "@/components/hero-section"
import { CountriesMarquee } from "@/components/countries-marquee"
import { HistorySection } from "@/components/history-section"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <CountriesMarquee />
      <HistorySection />
      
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
