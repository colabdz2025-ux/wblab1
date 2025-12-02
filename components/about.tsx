"use client"

import { useEffect, useState } from "react"

export default function About() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    const section = document.querySelector("#about")
    if (section) observer.observe(section)

    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" className="py-20 px-4 bg-card/50">
      <div className="max-w-4xl mx-auto">
        <div
          className={`transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-foreground">О себе</h2>
          <div className="space-y-6 text-muted-foreground leading-relaxed">
            <p>
              Я страстный веб-разработчик с опытом создания цифровых решений, которые не только выглядят прекрасно, но и
              работают безупречно. Мое увлечение кроется в пересечении дизайна и технологий, где я создаю
              пользовательские интерфейсы, которые приносят удовольствие использованием.
            </p>
            <p>
              Специализируюсь на фронтенд-разработке с использованием современных фреймворков, таких как React и
              Next.js. Я также имею опыт в разработке бэкэнда и полнофункциональных приложений. Всегда стремлюсь к
              совершенству и лучшим практикам в веб-разработке.
            </p>
            <p>
              В свободное время я люблю изучать новые технологии, участвовать в проектах с открытым исходным кодом и
              делиться знаниями с сообществом разработчиков.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
