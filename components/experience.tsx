import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const experiences = [
  {
    period: "2022年 - 現在",
    role: "シニアフルスタックエンジニア",
    company: "Tech Innovations株式会社",
    description:
      "10万人以上のユーザーにサービスを提供するAI搭載SaaSプラットフォームの開発をリード。マイクロサービスインフラを設計し、予測分析のためのMLモデルを実装。",
    technologies: ["Next.js", "Python", "TensorFlow", "AWS", "PostgreSQL"],
  },
  {
    period: "2020年 - 2022年",
    role: "フルスタックエンジニア",
    company: "Digital Solutions株式会社",
    description:
      "複数のクライアント向けWebおよびモバイルアプリケーションを構築・保守。最適化により読み込み時間を60%削減し、CI/CDパイプラインを実装。",
    technologies: ["React", "React Native", "Node.js", "MongoDB", "Docker"],
  },
  {
    period: "2018年 - 2020年",
    role: "Webおよびモバイルアプリエンジニア",
    company: "StartupHub",
    description:
      "iOSとAndroid向けのクロスプラットフォームモバイルアプリケーションを開発。デザインチームと協力して直感的なユーザー体験を創造し、サードパーティAPIを統合。",
    technologies: ["React Native", "Firebase", "Redux", "REST APIs"],
  },
  {
    period: "2017年 - 2018年",
    role: "ジュニアエンジニア",
    company: "WebCraft Agency",
    description:
      "レスポンシブWebサイトの構築とモダンな開発手法の学習からキャリアをスタート。20以上のクライアントプロジェクトに貢献し、フロントエンド技術の専門知識を習得。",
    technologies: ["JavaScript", "React", "CSS", "Git"],
  },
]

export function Experience() {
  return (
    <section id="experience" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-balance">経歴</h2>
        <div className="space-y-6">
          {experiences.map((exp, index) => (
            <Card key={index} className="border-border hover:border-primary/50 transition-colors">
              <CardContent className="p-6">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                  <div>
                    <h3 className="text-xl font-semibold">{exp.role}</h3>
                    <p className="text-primary font-medium">{exp.company}</p>
                  </div>
                  <span className="text-sm text-muted-foreground font-mono">{exp.period}</span>
                </div>
                <p className="text-muted-foreground mb-4 leading-relaxed">{exp.description}</p>
                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <Badge key={tech} variant="outline" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
