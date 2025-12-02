"use client"

import { useEffect, useState } from "react"

interface Experience {
  title: string
  company: string
  period: string
  description: string
}

const experienceData: Experience[] = [
  {
    title: "Старший фронтенд-разработчик",
    company: "Tech Company Inc.",
    period: "2022 - по настоящее время",
    description:
      "Разрабатываю и поддерживаю фронтенд-приложения, используя React и Next.js. Работаю в команде над оптимизацией производительности и улучшением пользовательского опыта.",
  },
  {
    title: "Фронтенд-разработчик",
    company: "Web Solutions Ltd.",
    period: "2020 - 2022",
    description:
      "Создавал интерактивные веб-приложения, работал с API, реализовывал отзывчивый дизайн. Участвовал в проектах с использованием Vue.js и Angular.",
  },
  {
    title: "Младший веб-разработчик",
    company: "StartUp Pro",
    period: "2018 - 2020",
    description:
      "Изучал и применял современные веб-технологии. Разрабатывал статические сайты, работал над фронтенд-логикой приложений.",
  },
]

export default function Experience() {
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

    const section = document.querySelector("#experience")
    if (section) observer.observe(section)

    return () => observer.disconnect()
  }, [])

  return (
    <section id="experience" className="py-20 px-4 bg-card/50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-foreground">Опыт работы</h2>

        <div className="space-y-6">
          {experienceData.map((exp, index) => (
            <div
              key={exp.company}
              className={`p-6 bg-background rounded-lg border border-border transition-all duration-1000 ${
                isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-2">
                <div>
                  <h3 className="text-xl font-semibold text-foreground">{exp.title}</h3>
                  <p className="text-primary font-medium">{exp.company}</p>
                </div>
                <p className="text-muted-foreground text-sm">{exp.period}</p>
              </div>
              <p className="text-muted-foreground leading-relaxed">{exp.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
