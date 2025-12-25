import Link from "next/link"

const features = [
  {
    title: "Campaign Builder",
    description:
      "Create, edit, and schedule email campaigns with a powerful yet simple editor.",
    icon: "📧",
  },
  {
    title: "AI Email Writer",
    description:
      "Generate high‑converting email copy instantly using AI.",
    icon: "🤖",
  },
  {
    title: "Audience Management",
    description:
      "Import contacts, segment audiences, and manage subscribers easily.",
    icon: "👥",
  },
  {
    title: "Templates Library",
    description:
      "Use professionally designed templates or create reusable ones.",
    icon: "🧩",
  },
  {
    title: "Analytics & Tracking",
    description:
      "Track opens, clicks, and performance in real time.",
    icon: "📊",
  },
  {
    title: "Scheduling & Automation",
    description:
      "Schedule campaigns or automate recurring sends with precision.",
    icon: "⏰",
  },
  {
    title: "Webhooks & API",
    description:
      "Integrate with your product using secure API keys and webhooks.",
    icon: "🔑",
  },
  {
    title: "Billing & Usage Control",
    description:
      "Flexible plans, Stripe billing, and usage‑based limits.",
    icon: "💳",
  },
]

export default function FeaturesPage() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-20">
      {/* Hero */}
      <section className="mb-20 text-center">
        <h1 className="text-4xl font-bold">
          Everything you need to run email campaigns
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Powerful tools designed for startups, teams, and growing businesses.
        </p>

        <div className="mt-8 flex justify-center gap-4">
          <Link
            href="/register"
            className="rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground"
          >
            Get Started
          </Link>
          <Link
            href="/pricing"
            className="rounded-lg border px-6 py-3 text-sm font-medium"
          >
            View Pricing
          </Link>
        </div>
      </section>

      {/* Features Grid */}
      <section className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <div
            key={feature.title}
            className="rounded-xl border p-6 hover:shadow-md transition"
          >
            <div className="mb-4 text-3xl">
              {feature.icon}
            </div>
            <h3 className="text-lg font-semibold">
              {feature.title}
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              {feature.description}
            </p>
          </div>
        ))}
      </section>

      {/* CTA */}
      <section className="mt-24 rounded-2xl bg-muted p-10 text-center">
        <h2 className="text-2xl font-semibold">
          Ready to send better emails?
        </h2>
        <p className="mt-2 text-muted-foreground">
          Launch campaigns faster with AI‑powered tools.
        </p>

        <Link
          href="/register"
          className="mt-6 inline-block rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground"
        >
          Start Free Trial
        </Link>
      </section>
    </main>
  )
}
