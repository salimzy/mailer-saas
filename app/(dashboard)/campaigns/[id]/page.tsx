export default function ViewCampaignPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Campaign Overview</h1>
          <p className="text-sm text-muted-foreground">
            View campaign details and performance
          </p>
        </div>

        <div className="flex gap-2">
          <a
            href="/dashboard/campaigns/1/edit"
            className="rounded-lg border px-4 py-2 text-sm"
          >
            Edit campaign
          </a>
          <button className="rounded-lg bg-primary px-4 py-2 text-sm text-primary-foreground">
            Duplicate
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-6 md:grid-cols-4">
        <StatCard title="Status" value="Scheduled" />
        <StatCard title="Recipients" value="1,245" />
        <StatCard title="Open Rate" value="42%" />
        <StatCard title="Click Rate" value="8.3%" />
      </div>

      {/* Main Content */}
      <div className="grid gap-6 md:grid-cols-3">
        {/* Left: Details */}
        <div className="md:col-span-1 space-y-6">
          <div className="rounded-xl border p-4 space-y-3">
            <h2 className="font-medium">Campaign Details</h2>

            <Detail label="Campaign name" value="December Product Launch" />
            <Detail label="From" value="Mailflow AI <hello@mailflow.ai>" />
            <Detail
              label="Subject"
              value="We just launched something new 🚀"
            />
            <Detail label="Audience" value="All contacts" />
            <Detail label="Scheduled for" value="Dec 30, 2025 • 10:00 AM" />
          </div>
        </div>

        {/* Right: Email Preview */}
        <div className="md:col-span-2">
          <div className="rounded-xl border p-4">
            <h2 className="mb-3 font-medium">Email Preview</h2>

            <div className="rounded-lg border bg-muted/30 p-4 text-sm leading-relaxed">
              <p>Hey there 👋</p>
              <br />
              <p>
                We’re excited to announce the launch of our newest feature —
                built to help you send better email campaigns, faster.
              </p>
              <br />
              <p>
                👉 Create campaigns  
                👉 Use AI to write content  
                👉 Track opens & clicks
              </p>
              <br />
              <p>Thanks for being part of the journey,</p>
              <p>— Mailflow AI Team</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="flex justify-end gap-2">
        <button className="rounded-lg border px-4 py-2 text-sm">
          Back to campaigns
        </button>
        <button className="rounded-lg bg-destructive px-4 py-2 text-sm text-white">
          Cancel campaign
        </button>
      </div>
    </div>
  )
}

/* Small Components */

function StatCard({ title, value }: { title: string; value: string }) {
  return (
    <div className="rounded-xl border p-4">
      <p className="text-sm text-muted-foreground">{title}</p>
      <p className="text-xl font-semibold">{value}</p>
    </div>
  )
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="text-sm font-medium">{value}</p>
    </div>
  )
}
