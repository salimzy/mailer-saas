"use client"

const campaigns = [
  {
    id: "1",
    name: "December Product Launch",
    status: "Scheduled",
    recipients: 1245,
    openRate: "42%",
    updatedAt: "Dec 20, 2025",
  },
  {
    id: "2",
    name: "Weekly Newsletter",
    status: "Sent",
    recipients: 980,
    openRate: "38%",
    updatedAt: "Dec 18, 2025",
  },
  {
    id: "3",
    name: "Black Friday Promo",
    status: "Draft",
    recipients: 0,
    openRate: "--",
    updatedAt: "Dec 10, 2025",
  },
]

export default function CampaignsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Campaigns</h1>
          <p className="text-sm text-muted-foreground">
            Manage and track your email campaigns
          </p>
        </div>

        <a
          href="/dashboard/campaigns/new"
          className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
        >
          New Campaign
        </a>
      </div>

      {/* Table */}
      <div className="rounded-xl border">
        <table className="w-full text-sm">
          <thead className="border-b bg-muted/40">
            <tr>
              <th className="p-4 text-left">Campaign</th>
              <th className="p-4">Status</th>
              <th className="p-4">Recipients</th>
              <th className="p-4">Open rate</th>
              <th className="p-4">Last updated</th>
              <th className="p-4"></th>
            </tr>
          </thead>

          <tbody>
            {campaigns.map((c) => (
              <tr key={c.id} className="border-b hover:bg-muted/30">
                <td className="p-4 font-medium">{c.name}</td>
                <td className="p-4">
                  <StatusBadge status={c.status} />
                </td>
                <td className="p-4 text-center">{c.recipients}</td>
                <td className="p-4 text-center">{c.openRate}</td>
                <td className="p-4 text-center text-muted-foreground">
                  {c.updatedAt}
                </td>
                <td className="p-4 text-right">
                  <a
                    href={`/dashboard/campaigns/${c.id}`}
                    className="text-primary hover:underline"
                  >
                    View
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

/* Status Badge */

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    Draft: "bg-muted text-muted-foreground",
    Scheduled: "bg-blue-100 text-blue-700",
    Sent: "bg-green-100 text-green-700",
  }

  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-medium ${
        styles[status]
      }`}
    >
      {status}
    </span>
  )
}
