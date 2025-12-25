export default function BillingPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold">Billing</h1>
        <p className="text-sm text-muted-foreground">
          Manage your subscription and usage
        </p>
      </div>

      {/* Current Plan */}
      <div className="rounded-xl border p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-medium">Current Plan</h2>
            <p className="text-sm text-muted-foreground">
              You are currently on the <b>Free</b> plan
            </p>
          </div>

          <button className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">
            Upgrade plan
          </button>
        </div>
      </div>

      {/* Usage */}
      <div className="rounded-xl border p-6 space-y-4">
        <h2 className="text-lg font-medium">Usage this month</h2>

        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Emails sent</span>
            <span>120 / 500</span>
          </div>
          <div className="h-2 rounded bg-muted">
            <div className="h-2 w-[24%] rounded bg-primary" />
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>AI credits used</span>
            <span>30 / 100</span>
          </div>
          <div className="h-2 rounded bg-muted">
            <div className="h-2 w-[30%] rounded bg-primary" />
          </div>
        </div>
      </div>

      {/* Plans */}
      <div className="grid gap-6 md:grid-cols-3">
        {/* Free */}
        <PlanCard
          title="Free"
          price="$0"
          features={[
            "500 emails / month",
            "Basic analytics",
            "Limited AI usage",
          ]}
          cta="Current plan"
          disabled
        />

        {/* Pro */}
        <PlanCard
          title="Pro"
          price="$19 / month"
          features={[
            "Unlimited campaigns",
            "Advanced analytics",
            "Higher AI limits",
            "Priority support",
          ]}
          cta="Upgrade"
        />

        {/* Business */}
        <PlanCard
          title="Business"
          price="$49 / month"
          features={[
            "Everything in Pro",
            "Highest AI limits",
            "Team access",
            "Dedicated support",
          ]}
          cta="Upgrade"
        />
      </div>
    </div>
  )
}

/* Plan Card Component */
function PlanCard({
  title,
  price,
  features,
  cta,
  disabled,
}: {
  title: string
  price: string
  features: string[]
  cta: string
  disabled?: boolean
}) {
  return (
    <div className="rounded-xl border p-6 space-y-4">
      <div>
        <h3 className="text-lg font-medium">{title}</h3>
        <p className="text-2xl font-semibold">{price}</p>
      </div>

      <ul className="space-y-2 text-sm text-muted-foreground">
        {features.map((f) => (
          <li key={f}>✓ {f}</li>
        ))}
      </ul>

      <button
        disabled={disabled}
        className={`w-full rounded-lg py-2 text-sm font-medium ${
          disabled
            ? "bg-muted text-muted-foreground"
            : "bg-primary text-primary-foreground hover:opacity-90"
        }`}
      >
        {cta}
      </button>
    </div>
  )
}
