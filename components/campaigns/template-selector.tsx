"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

type Template = {
  id: string
  name: string
  description: string
  html: string
}

const templates: Template[] = [
  {
    id: "blank",
    name: "Blank",
    description: "Start from scratch",
    html: "<p></p>",
  },
  {
    id: "welcome",
    name: "Welcome Email",
    description: "Greet new subscribers",
    html: `
      <h2>Welcome 🎉</h2>
      <p>We're excited to have you on board.</p>
      <p>Let us know if you need anything.</p>
    `,
  },
  {
    id: "promotion",
    name: "Promotion",
    description: "Promote a product or offer",
    html: `
      <h2>Special Offer 💥</h2>
      <p>Enjoy a limited-time discount.</p>
      <a href="#">Shop now</a>
    `,
  },
]

export function TemplateSelector({
  onSelect,
}: {
  onSelect: (html: string) => void
}) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Templates</Button>
      </DialogTrigger>

      <DialogContent className="max-w-4xl">
        <DialogHeader>
          <DialogTitle>Select a Template</DialogTitle>
        </DialogHeader>

        <Separator />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {templates.map((template) => (
            <button
              key={template.id}
              onClick={() => onSelect(template.html)}
              className="rounded-lg border p-4 text-left hover:border-primary hover:bg-muted transition"
            >
              <h3 className="font-semibold">{template.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {template.description}
              </p>

              {/* Preview box */}
              <div className="mt-3 h-24 overflow-hidden rounded border bg-white p-2 text-xs text-muted-foreground">
                <div
                  dangerouslySetInnerHTML={{ __html: template.html }}
                />
              </div>
            </button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  )
}
