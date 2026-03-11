"use client"

import { Globe } from "lucide-react"
import { countriesRow1, countriesRow2, countriesRow3, countriesRow4, type Country } from "@/lib/countries-data"

function FlagItem({ country }: { country: Country }) {
  return (
    <a
      href={country.governmentUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group block flex-shrink-0 p-2"
    >
      <img
        src={`https://flagcdn.com/w160/${country.code}.png`}
        alt={`Bandeira ${country.name}`}
        className="h-16 w-35 rounded shadow-md transition-all duration-1000 ease-in-out group-hover:rotate-385 group-hover:scale-110 group-hover:ring-4 group-hover:shadow-xl md:h-20"
        loading="lazy"
      />
    </a>
  )
}

function FlagsRow({ countries, direction, speed = "normal" }: { countries: Country[], direction: "left" | "right", speed?: "slow" | "normal" | "fast" }) {
  const animationClass = direction === "left" ? "animate-scroll-left" : "animate-scroll-right"
  const speedClass = speed === "slow" ? "animation-slow" : speed === "fast" ? "animation-fast" : ""

  return (
    <div className="flex w-full overflow-hidden py-8">
      <div className={`flex gap-8 ${animationClass} ${speedClass}`}>
        {[...countries, ...countries, ...countries, ...countries].map((country, index) => (
          <FlagItem key={`${country.code}-${index}`} country={country} />
        ))}
      </div>
    </div>
  )
}

export function HeroSection() {
  return (
    <section className="relative flex min-h-screen w-full flex-col bg-card text-foreground">
      {/* Conteúdo principal no topo */}
      <div className="relative z-10 mx-auto flex flex-col items-center justify-center px-4 py-12 text-center">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 md:h-20 md:w-20">
          <Globe className="h-10 w-10 text-primary md:h-12 md:w-12" />
        </div>
        <h1 className="mb-4 font-serif text-3xl font-bold tracking-tight text-primary text-balance md:text-5xl lg:text-6xl">
          Organização das Nações Unidas
        </h1>
        <p className="mx-auto max-w-2xl text-base text-muted-foreground md:text-lg">
          Unindo nações para a paz, segurança e desenvolvimento sustentável desde 1945
        </p>
      </div>

      {/* 4 Linhas horizontais de bandeiras */}
      <div className="flex flex-1 flex-col justify-center gap-4 overflow-hidden py-8">
        <FlagsRow countries={countriesRow1} direction="left" speed="normal" />
        <FlagsRow countries={countriesRow2} direction="right" speed="slow" />
        <FlagsRow countries={countriesRow3} direction="left" speed="fast" />
        <FlagsRow countries={countriesRow4} direction="right" speed="normal" />
      </div>
    </section>
  )
}
