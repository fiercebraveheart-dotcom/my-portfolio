"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Code2, Smartphone, Brain } from "lucide-react"
import { useEffect, useRef, useState } from "react"

const skillCategories = [
  {
    title: "Web開発",
    icon: Code2,
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express",
      "GraphQL",
      "PostgreSQL",
      "MongoDB",
      "Tailwind CSS",
      "Docker",
      "AWS",
      "Vercel",
      "Angular.js",
      "Vue.js",
      "WordPress",
      "Shopify",
      "Wix Studio",
      "EC-CUBE",
      "Laravel",
      "Django",
      "FastAPI",
    ],
  },
  {
    title: "モバイル開発",
    icon: Smartphone,
    skills: [
      "React Native",
      "Flutter",
      "iOS",
      "Android",
      "Expo",
      "Firebase",
      "Redux",
      "MobX",
      "REST APIs",
      "プッシュ通知",
    ],
  },
  {
    title: "AI・機械学習",
    icon: Brain,
    skills: [
      "Python",
      "TensorFlow",
      "PyTorch",
      "OpenAI API",
      "LangChain",
      "ベクトルDB",
      "自然言語処理",
      "コンピュータビジョン",
      "モデルデプロイ",
      "AI SDK",
    ],
  },
]

export function Skills() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="skills" ref={sectionRef} className="py-24 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <h2
          className={`text-3xl sm:text-4xl font-bold mb-12 text-balance text-white transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          スキル・専門分野
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => {
            const Icon = category.icon
            return (
              <Card
                key={category.title}
                className={`border-border transition-all duration-700 hover:shadow-xl hover:scale-105 hover:-translate-y-2 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{
                  transitionDelay: `${index * 150}ms`,
                }}
              >
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 rounded-lg bg-primary/10 transition-all duration-300 group-hover:bg-primary/20 group-hover:rotate-12">
                      <Icon className="h-6 w-6 text-primary transition-transform duration-300 group-hover:scale-110" />
                    </div>
                    <CardTitle className="text-xl">{category.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <Badge
                        key={skill}
                        variant="secondary"
                        className={`text-sm transition-all duration-500 hover:scale-110 hover:bg-primary hover:text-primary-foreground cursor-default ${
                          isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
                        }`}
                        style={{
                          transitionDelay: `${index * 150 + skillIndex * 50}ms`,
                        }}
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
