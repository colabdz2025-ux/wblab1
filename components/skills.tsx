"use client"

import { useEffect, useState } from "react"

interface Skill {
  category: string
  items: string[]
}

const skillsData: Skill[] = [
  {
    category: "Фронтенд",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "HTML5", "CSS3", "JavaScript"],
  },
  {
    category: "Бэкэнд",
    items: ["Node.js", "Express", "PostgreSQL", "MongoDB", "REST API", "GraphQL"],
  },
  {
    category: "Инструменты",
    items: ["Git", "GitHub", "VS Code", "Figma", "Docker", "Vercel", "NPM"],
  },
]

export default function Skills() {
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

    const section = document.querySelector("#skills")
    if (section) observer.observe(section)

    return () => observer.disconnect()
  }, [])

  return (
    <section id="skills" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-foreground">Навыки</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {skillsData.map((skillGroup, index) => (
            <div
              key={skillGroup.category}
              className={`p-6 bg-card rounded-lg border border-border transition-all duration-1000 transform hover:scale-105 hover:shadow-lg ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <h3 className="text-xl font-semibold mb-4 text-primary">{skillGroup.category}</h3>
              <div className="flex flex-wrap gap-2">
                {skillGroup.items.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm font-medium hover:bg-primary/30 transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
