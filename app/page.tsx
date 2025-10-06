import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Skills } from "@/components/skills"
import { Projects } from "@/components/projects"
import { Navigation } from "@/components/navigation"
import { BinaryAnimation } from "@/components/binary-animation"
import { Footer } from "@/components/footer"
import { ScrollToTop } from "@/components/scroll-to-top"
import { WorkStyle } from "@/components/work-style"

export default function Home() {
  return (
    <div className="min-h-screen">
      <BinaryAnimation />
      <Navigation />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <WorkStyle />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  )
}
