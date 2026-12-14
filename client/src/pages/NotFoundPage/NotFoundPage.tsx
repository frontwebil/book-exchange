import { cn } from "cn"
import { Link } from "react-router"

import { buttonVariants } from "@/components/ui/button"

export default function NotFoundPage() {
  return (
    <section className="flex flex-1 flex-col items-center justify-center gap-4 p-6 text-center">
      <p className="text-sm font-medium text-muted-foreground">404</p>
      <h1 className="text-2xl font-semibold tracking-tight">
        Сторінку не знайдено
      </h1>
      <Link to="/" className={cn(buttonVariants({ variant: "outline" }))}>
        На головну
      </Link>
    </section>
  )
}
