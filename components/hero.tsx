"use client"

import { useEffect } from "react"

const ArrowDownIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
  </svg>
)

export default function Hero() {
  useEffect(() => {
    const handleArrowClick = () => {
      const aboutSection = document.querySelector("#about")
      aboutSection?.scrollIntoView({ behavior: "smooth" })
    }

    const arrow = document.querySelector(".scroll-arrow")
    arrow?.addEventListener("click", handleArrowClick)

    return () => arrow?.removeEventListener("click", handleArrowClick)
  }, [])

  return (
    <section className="min-h-screen flex items-center justify-center pt-20 md:pt-0 px-4 bg-gradient-to-b from-background via-background to-background/50">
      <div className="max-w-3xl mx-auto text-center animate-in fade-in duration-1000">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance text-foreground">Привет! Я веб-разработчик</h1>
        <p className="text-lg md:text-xl text-muted-foreground mb-8 text-balance max-w-2xl mx-auto">
          Создаю современные, отзывчивые веб-приложения с использованием современных технологий. Специализируюсь на
          фронтенде и полнофункциональной разработке.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <a
            href="#projects"
            className="px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-semibold"
          >
            Смотреть проекты
          </a>
          <a
            href="#contact"
            className="px-8 py-3 border border-primary text-primary hover:bg-primary/10 rounded-lg transition-colors font-semibold"
          >
            Связаться со мной
          </a>
        </div>

        <button
          className="scroll-arrow mx-auto mt-16 p-2 rounded-full bg-secondary/50 hover:bg-secondary transition-colors animate-bounce cursor-pointer"
          aria-label="Scroll down"
        >
          <ArrowDownIcon />
        </button>
      </div>
    </section>
  )
}
