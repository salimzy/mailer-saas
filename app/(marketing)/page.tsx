export default function LandingPage() {
  return (
    <main className="flex flex-col">
      {/* Hero */}
      <section className="bg-gradient-to-b from-background to-muted py-24">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <h1 className="text-5xl font-bold tracking-tight">
            Create, send, and track email campaigns — powered by AI
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">
            Write emails with AI, manage contacts, schedule campaigns,
            and track performance — all in one place.
          </p>

          <div className="mt-8 flex justify-center gap-4">
            <a className="rounded-lg bg-primary px-6 py-3 text-primary-foreground">
              Get Started Free
            </a>
            <a className="rounded-lg border px-6 py-3">
              See How It Works
            </a>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-center text-3xl font-bold">
            Everything you need to run email campaigns
          </h2>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {features.map((f) => (
              <div
                key={f.title}
                className="rounded-xl border p-6"
              >
                <h3 className="text-lg font-semibold">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="bg-muted py-24">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <h2 className="text-3xl font-bold">Simple pricing</h2>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            <PricingCard
              title="Free"
              price="$0"
              features={[
                "3 campaigns",
                "10 AI emails",
                "Basic analytics",
              ]}
            />
            <PricingCard
              featured
              title="Pro"
              price="$19/mo"
              features={[
                "Unlimited campaigns",
                "200 AI emails",
                "Full analytics",
              ]}
            />
            <PricingCard
              title="Business"
              price="$49/mo"
              features={[
                "1,000 AI emails",
                "Priority support",
              ]}
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 text-center">
        <h2 className="text-4xl font-bold">
          Start sending smarter emails today
        </h2>
        <a className="mt-6 inline-block rounded-lg bg-primary px-8 py-4 text-primary-foreground">
          Create Free Account
        </a>
      </section>
    </main>
  )
}

const features = [
  {
    title: "AI Email Writer",
    desc: "Generate email copy instantly using AI.",
  },
  {
    title: "Campaign Scheduling",
    desc: "Send now or schedule for later.",
  },
  {
    title: "Real Analytics",
    desc: "Track opens and clicks in real time.",
  },
]

function PricingCard({ title, price, features, featured }: any) {
  return (
    <div
      className={`rounded-xl border p-6 ${
        featured ? "border-primary" : ""
      }`}
    >
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="mt-4 text-3xl font-bold">{price}</p>

      <ul className="mt-6 space-y-2 text-sm">
        {features.map((f: string) => (
          <li key={f}>✓ {f}</li>
        ))}
      </ul>

      <button className="mt-6 w-full rounded-lg bg-primary py-2 text-primary-foreground">
        Get Started
      </button>
    </div>
  )
}
