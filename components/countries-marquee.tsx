"use client"

const countries = [
  "Brasil", "Estados Unidos", "China", "Índia", "Rússia", "Reino Unido", "França", 
  "Alemanha", "Japão", "Itália", "Canadá", "Austrália", "México", "Coreia do Sul", 
  "Espanha", "Argentina", "África do Sul", "Arábia Saudita", "Turquia", "Indonésia",
  "Nigéria", "Egito", "Paquistão", "Bangladesh", "Vietnã", "Filipinas", "Tailândia",
  "Colômbia", "Chile", "Peru", "Venezuela", "Portugal", "Grécia", "Suécia", "Noruega",
  "Dinamarca", "Finlândia", "Polônia", "Ucrânia", "Romênia", "Países Baixos", "Bélgica",
  "Suíça", "Áustria", "Israel", "Emirados Árabes", "Singapura", "Malásia", "Nova Zelândia",
  "Irlanda", "Hungria", "República Tcheca", "Marrocos", "Argélia", "Quênia", "Etiópia"
]

export function CountriesMarquee() {
  return (
    <div className="relative overflow-hidden bg-primary py-4">
      <div className="flex animate-marquee whitespace-nowrap">
        {[...countries, ...countries].map((country, index) => (
          <span 
            key={index} 
            className="mx-6 text-sm font-medium text-primary-foreground/90"
          >
            {country}
          </span>
        ))}
      </div>
      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-marquee {
          animation: marquee 60s linear infinite;
        }
      `}</style>
    </div>
  )
}
