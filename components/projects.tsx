import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ExternalLink } from "lucide-react"

const projects = [
  {
    title: "企業関連サイト 制作",
    description:
      "中古トラック販売・買取専門店向けコーポレートサイト。在庫管理システム、車検・点検予約機能を統合し、地域密着型サービスを実現。",
    image: "/truckichi-corporate-site.png",
    technologies: ["WordPress"],
    demo: "https://truckichi-soka.co.jp/",
  },
  {
    title: "不動産関連サイト 制作",
    description:
      "不動産フラッグシップストア向けWebサイト。物件検索、オンライン相談予約、サポート事業の紹介を統合し、顧客満足度向上を実現。",
    image: "/skyhome-real-estate-site.png",
    technologies: ["WordPress"],
    demo: "https://skyhome-flagship-store.com/",
  },
  {
    title: "形成外科関連 医療クリニックサイト制作",
    description:
      "歯科クリニック向けマウスピース矯正専門サイト。オンライン予約、無料相談申込、治療費シミュレーション機能を搭載し、患者満足度向上を実現。",
    image: "/meitokucho-dental-clinic.png",
    technologies: ["WordPress"],
    demo: "https://meitokucho-dental.com/",
  },
  {
    title: "女性向け衣料品関連サイト 制作",
    description:
      "婚礼業界向けファッションブランドサイト。エレガントなデザインと直感的なUI/UXで、ブランドの世界観を表現。サービス紹介、採用情報を統合。",
    image: "/tricepied-womens-fashion.png",
    technologies: ["WordPress"],
    demo: "https://www.tricepied.co.jp/",
  },
  {
    title: "旅行及びカフェ関連サイト 制作",
    description:
      "逗子のシーサイドイタリアンレストラン向けWebサイト。美しいビジュアルとインタラクティブな演出で、海辺の雰囲気を表現。予約機能、メニュー表示を実装。",
    image: "/cantina-cafe-restaurant.png",
    technologies: ["Vue.js", "PIXI.js"],
    demo: "https://www.cantina-zushi.com/",
  },
  {
    title: "ボイスチャットボット開発",
    description:
      "音声認識AIを活用した対話型ボイスチャットボット。自然な会話フローで24時間365日対応。多言語サポートとリアルタイム音声処理を実装。",
    image: "/voicebot-chatbot.png",
    technologies: ["Python", "OpenAI", "WebRTC", "React"],
    demo: "https://aisaas.pkshatech.com/voicebot/",
  },
  {
    title: "商品広告サイト 制作",
    description:
      "日本酒ブランド向けプロダクト広告サイト。伝統と革新を融合したビジュアルデザインで、商品の魅力を最大限に表現。ECサイト連携、ブランドストーリー紹介を実装。",
    image: "/kikusui-sake-product-site.jpg",
    technologies: ["WordPress", "WooCommerce"],
    demo: "https://kikusui-kamosudemitasu.com/",
  },
  {
    title: "商品広告目的LP制作",
    description:
      "ポカリスエット夏季キャンペーン向けランディングページ。鮮やかなビジュアルとダイナミックなアニメーションで、夏の水分補給の重要性を訴求。レスポンシブデザイン、SNS連携を実装。",
    image: "/pocarisweat-summer-lp.png",
    technologies: ["HTML5", "CSS3", "JavaScript", "GSAP"],
    demo: "https://pocarisweat.jp/summer/",
  },
]

export function Projects() {
  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-balance text-white">主なプロジェクト</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <Card key={index} className="border-border overflow-hidden group bg-card/80 backdrop-blur">
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardHeader>
                <CardTitle className="text-xl text-white">{project.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-white/90 text-sm mb-4 leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <Badge key={tech} variant="secondary" className="text-xs bg-secondary/80 text-white">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="gap-2">
                <Button size="sm" asChild className="w-full bg-white text-black hover:bg-white/90">
                  <a href={project.demo} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    デモ
                  </a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
