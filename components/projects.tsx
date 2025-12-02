"use client"

import { useEffect, useState } from "react"

interface Project {
  title: string
  description: string
  tags: string[]
  link?: string
  github?: string
}

const ExternalLinkIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
    />
  </svg>
)

const GithubIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
  </svg>
)

const projectsData: Project[] = [
  {
    title: "E-commerce платформа",
    description:
      "Полнофункциональная платформа электронной коммерции с системой управления продуктами, корзиной и оплатой. Реализована с использованием Next.js и PostgreSQL.",
    tags: ["Next.js", "React", "TypeScript", "PostgreSQL", "Stripe"],
    link: "#",
    github: "#",
  },
  {
    title: "Задачи и проекты",
    description:
      "Приложение для управления задачами с возможностью создания проектов, назначения задач и отслеживания прогресса. Синхронизация в реальном времени.",
    tags: ["React", "Firebase", "Tailwind CSS", "Redux"],
    link: "#",
    github: "#",
  },
  {
    title: "Социальная сеть",
    description:
      "Социальная платформа с функциями постов, комментариев, лайков и подписок. Реализована система уведомлений и микросервисная архитектура.",
    tags: ["Next.js", "GraphQL", "MongoDB", "Socket.io"],
    link: "#",
    github: "#",
  },
  {
    title: "Аналитический дашборд",
    description:
      "Интерактивный дашборд для отображения аналитических данных с графиками, таблицами и фильтрацией. Поддержка экспорта отчетов.",
    tags: ["React", "Chart.js", "API", "Tailwind CSS"],
    link: "#",
    github: "#",
  },
]

export default function Projects() {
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

    const section = document.querySelector("#projects")
    if (section) observer.observe(section)

    return () => observer.disconnect()
  }, [])

  return (
    <section id="projects" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-foreground">Проекты</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projectsData.map((project, index) => (
            <div
              key={project.title}
              className={`p-6 bg-card rounded-lg border border-border hover:border-primary/50 transition-all duration-300 transform hover:scale-105 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <h3 className="text-xl font-semibold mb-2 text-foreground">{project.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">{project.description}</p>

              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map((tag) => (
                  <span key={tag} className="px-2 py-1 bg-primary/10 text-primary text-xs rounded font-medium">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex gap-3">
                {project.link && (
                  <a
                    href={project.link}
                    className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors text-sm font-medium"
                  >
                    <ExternalLinkIcon />
                    Проект
                  </a>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors text-sm font-medium"
                  >
                    <GithubIcon />
                    Код
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
