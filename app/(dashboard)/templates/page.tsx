"use client"

const templates = [
  {
    id: "1",
    name: "Product Launch",
    description: "Announce a new feature or product",
    updatedAt: "Dec 18, 2025",
  },
  {
    id: "2",
    name: "Weekly Newsletter",
    description: "Share updates with your audience",
    updatedAt: "Dec 15, 2025",
  },
  {
    id: "3",
    name: "Promotional Offer",
    description: "Discounts, deals, and promotions",
    updatedAt: "Dec 10, 2025",
  },
]

export default function TemplatesPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Templates</h1>
          <p className="text-sm text-muted-foreground">
            Reusable email templates for faster campaigns
          </p>
        </div>

        <a
          href="/dashboard/templates/new"
          className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
        >
          New Template
        </a>
      </div>

      {/* Templates Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {templates.map((t) => (
          <div
            key={t.id}
            className="rounded-xl border p-5 hover:shadow-sm transition"
          >
            <div className="space-y-2">
              <h3 className="font-medium">{t.name}</h3>
              <p className="text-sm text-muted-foreground">
                {t.description}
              </p>
            </div>

            <div className="mt-4 flex items-center justify-between text-sm">
              <span className="text-muted-foreground">
                Updated {t.updatedAt}
              </span>

              <div className="flex gap-2">
                <a
                  href={`/dashboard/templates/${t.id}`}
                  className="text-primary hover:underline"
                >
                  View
                </a>
                <a
                  href={`/dashboard/templates/${t.id}/edit`}
                  className="text-primary hover:underline"
                >
                  Edit
                </a>
              </div>
            </div>
          </div>
        ))
        }
      </div>
    </div>
  )
}
