import { Card, CardContent } from "@/components/ui/card"
import { Clock, Calendar, Briefcase, Video, MessageSquare, CheckCircle } from "lucide-react"

const workStyleItems = [
  {
    icon: Clock,
    title: "営業時間",
    description: "9:00～20:00",
  },
  {
    icon: Calendar,
    title: "柔軟な対応",
    description: "土曜日、日曜日、祝日もプロジェクトに応じて柔軟に対応",
  },
  {
    icon: Briefcase,
    title: "プロジェクト対応範囲",
    description: "短期スポットプロジェクトから長期運営プロジェクトまで幅広く対応",
  },
  {
    icon: Video,
    title: "オンラインミーティング",
    description: "ZoomまたはGoogle Meetによるミーティング可能",
  },
  {
    icon: MessageSquare,
    title: "コミュニケーション",
    description: "ChatworkまたはSlackによる円滑なコミュニケーションを重視（営業時間内迅速対応可能）",
  },
  {
    icon: CheckCircle,
    title: "品質保証",
    description: "開発において常に高品質保証、納期厳守、信頼確保の原則を遵守",
  },
]

export function WorkStyle() {
  return (
    <section id="work-style" className="py-24 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-balance text-center text-white">対応体制</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {workStyleItems.map((item, index) => {
            const Icon = item.icon
            return (
              <Card key={index} className="border-border hover:border-primary/50 transition-colors">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-primary/10 text-primary">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                    </div>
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
