import {
  Mail,
  Users,
  MousePointerClick,
  TrendingUp,
} from "lucide-react"

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <p className="text-sm text-muted-foreground">
          Overview of your email campaigns
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Campaigns"
          value="24"
          icon={<Mail className="h-5 w-5" />}
        />
        <StatCard
          title="Subscribers"
          value="3,482"
          icon={<Users className="h-5 w-5" />}
        />
        <StatCard
          title="Open Rate"
          value="42%"
          icon={<TrendingUp className="h-5 w-5" />}
        />
        <StatCard
          title="Click Rate"
          value="18%"
          icon={<MousePointerClick className="h-5 w-5" />}
        />
      </div>

      {/* Main Content */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Recent Campaigns */}
        <div className="lg:col-span-2 rounded-lg border bg-background p-6">
          <h2 className="mb-4 text-lg font-semibold">Recent Campaigns</h2>

          <div className="space-y-4">
            {[
              { name: "Welcome Email", status: "Sent", rate: "48%" },
              { name: "Black Friday Sale", status: "Scheduled", rate: "-" },
              { name: "Product Update", status: "Sent", rate: "36%" },
            ].map((campaign, i) => (
              <div
                key={i}
                className="flex items-center justify-between rounded-md border p-4"
              >
                <div>
                  <p className="font-medium">{campaign.name}</p>
                  <p className="text-sm text-muted-foreground">
                    Status: {campaign.status}
                  </p>
                </div>
                <div className="text-sm font-medium">
                  Open Rate: {campaign.rate}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="rounded-lg border bg-background p-6">
          <h2 className="mb-4 text-lg font-semibold">This Month</h2>

          <div className="space-y-4">
            <QuickStat label="Emails Sent" value="12,430" />
            <QuickStat label="Bounces" value="124" />
            <QuickStat label="Unsubscribes" value="32" />
          </div>
        </div>
      </div>
    </div>
  )
}

/* ---------------- Components ---------------- */

function StatCard({
  title,
  value,
  icon,
}: {
  title: string
  value: string
  icon: React.ReactNode
}) {
  return (
    <div className="rounded-lg border bg-background p-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">{title}</p>
        <div className="text-muted-foreground">{icon}</div>
      </div>
      <p className="mt-2 text-3xl font-bold">{value}</p>
    </div>
  )
}

function QuickStat({
  label,
  value,
}: {
  label: string
  value: string
}) {
  return (
    <div className="flex items-center justify-between">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="font-semibold">{value}</p>
    </div>
  )
}
