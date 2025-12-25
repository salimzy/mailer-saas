{/* <Button
  onClick={async () => {
    const res = await fetch("/api/stripe/checkout", {
      method: "POST",
      body: JSON.stringify({
        priceId: process.env.NEXT_PUBLIC_PRO_PRICE_ID,
        userId,
      }),
    })
    const { url } = await res.json()
    window.location.href = url
  }}
>
  Upgrade to Pro
</Button> */}



import Link from "next/link"

const plans = [
  {
    name: "Free",
    price: "$0",
    description: "For trying things out",
    features: [
      "500 emails / month",
      "Basic templates",
      "Email analytics",
      "Community support",
    ],
    cta: "Get Started",
    popular: false,
  },
  {
    name: "Starter",
    price: "$19",
    description: "For small teams & startups",
    features: [
      "10,000 emails / month",
      "AI email writer",
      "Custom templates",
      "Scheduling",
      "Email support",
    ],
    cta: "Start Free Trial",
    popular: true,
  },
  {
    name: "Pro",
    price: "$49",
    description: "For growing businesses",
    features: [
      "50,000 emails / month",
      "Advanced analytics",
      "Automation & webhooks",
      "API access",
      "Priority support",
    ],
    cta: "Upgrade Now",
    popular: false,
  },
]

export default function PricingPage() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-20">
      {/* Header */}
      <section className="mb-20 text-center">
        <h1 className="text-4xl font-bold">
          Simple, transparent pricing
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Only pay for what you need. Upgrade anytime.
        </p>
      </section>

      {/* Pricing Cards */}
      <section className="grid gap-8 md:grid-cols-3">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`rounded-2xl border p-8 ${
              plan.popular
                ? "border-primary shadow-lg"
                : ""
            }`}
          >
            {plan.popular && (
              <span className="mb-4 inline-block rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
                Most Popular
              </span>
            )}

            <h2 className="text-xl font-semibold">
              {plan.name}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {plan.description}
            </p>

            <div className="mt-6 flex items-baseline gap-1">
              <span className="text-4xl font-bold">
                {plan.price}
              </span>
              <span className="text-sm text-muted-foreground">
                /month
              </span>
            </div>

            <ul className="mt-6 space-y-3 text-sm">
              {plan.features.map((feature) => (
                <li key={feature} className="flex gap-2">
                  <span className="text-primary">✓</span>
                  {feature}
                </li>
              ))}
            </ul>

            <Link
              href="/register"
              className={`mt-8 block rounded-lg px-4 py-3 text-center text-sm font-medium ${
                plan.popular
                  ? "bg-primary text-primary-foreground"
                  : "border"
              }`}
            >
              {plan.cta}
            </Link>
          </div>
        ))}
      </section>

      {/* FAQ / CTA */}
      <section className="mt-24 text-center">
        <h2 className="text-2xl font-semibold">
          Need more?
        </h2>
        <p className="mt-2 text-muted-foreground">
          Contact us for enterprise pricing and custom limits.
        </p>

        <Link
          href="/contact"
          className="mt-6 inline-block rounded-lg border px-6 py-3 text-sm font-medium"
        >
          Contact Sales
        </Link>
      </section>
    </main>
  )
}

