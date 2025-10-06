import { MessageCircle, Hash } from "lucide-react"

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-border bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">©2025. 水野 康平 Copyright</p>
          <div className="flex items-center gap-4">
            <a
              href="https://discord.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-[#5865F2] transition-colors"
              aria-label="Discord"
            >
              <MessageCircle className="h-5 w-5" />
            </a>
            <a
              href="https://slack.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-[#4A154B] transition-colors"
              aria-label="Slack"
            >
              <Hash className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
