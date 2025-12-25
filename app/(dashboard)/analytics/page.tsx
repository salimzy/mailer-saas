export default function AnalyticsPage() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      <Stat title="Sent" value="1,200" />
      <Stat title="Opens" value="540" />
      <Stat title="Clicks" value="214" />
    </div>
  )
}

function Stat({ title, value }: any) {
  return (
    <div className="rounded-lg border bg-background p-6">
      <p className="text-sm text-muted-foreground">{title}</p>
      <p className="text-3xl font-bold">{value}</p>
    </div>
  )
}
