import { Button } from "@/components/ui/button"
import { ArrowDown } from "lucide-react"
import Image from "next/image"

export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center relative px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 text-center lg:text-left">
            <div className="space-y-4">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-balance drop-shadow-[0_4px_12px_rgba(0,0,0,0.4)]">
                水野 康平
              </h1>
              <p className="text-xl sm:text-2xl text-muted-foreground text-balance drop-shadow-[0_2px_8px_rgba(0,0,0,0.3)]">
                長年にわたり蓄積してきた経験と知識で、最高の品質と最大限の完璧さを保証します
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <Button size="lg" asChild>
                <a href="#projects">作品を見る</a>
              </Button>
            </div>
          </div>

          <div className="relative aspect-square lg:aspect-auto lg:h-[600px] rounded-2xl overflow-hidden">
            <Image src="/images/profile.png" alt="水野 康平" fill className="object-cover" priority />
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-foreground transition-colors animate-bounce"
      >
        <ArrowDown className="h-6 w-6" />
        <span className="sr-only">スクロールダウン</span>
      </a>
    </section>
  )
}
