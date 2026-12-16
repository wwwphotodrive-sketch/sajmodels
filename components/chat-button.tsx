import Link from 'next/link'
import { MessageSquare } from 'lucide-react'

export function ChatButton() {
  return (
    <Link
      href="/contact-us"
      aria-label="Message us"
      className="fixed right-5 bottom-1/3 z-30 flex size-14 items-center justify-center rounded-full bg-muted-foreground text-primary-foreground shadow-lg ring-2 ring-primary-foreground/20 transition-transform hover:scale-105"
    >
      <MessageSquare className="size-6" />
    </Link>
  )
}
