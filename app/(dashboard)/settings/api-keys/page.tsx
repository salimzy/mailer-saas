"use client"

import { useState } from "react"

export default function ApiKeysPage() {
  const [revealed, setRevealed] = useState(false)

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold">API Keys</h1>
        <p className="text-sm text-muted-foreground">
          Use these keys to authenticate API requests and webhooks
        </p>
      </div>

      {/* API Key Card */}
      <div className="rounded-xl border p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-medium">Primary API Key</h2>
            <p className="text-sm text-muted-foreground">
              Keep this key secret
            </p>
          </div>

          <button
            className="rounded-lg border px-4 py-2 text-sm"
            onClick={() => setRevealed(!revealed)}
          >
            {revealed ? "Hide" : "Reveal"}
          </button>
        </div>

        <div className="flex items-center gap-3">
          <input
            readOnly
            value={revealed ? "mf_live_1234567890abcdef" : "••••••••••••••••••••"}
            className="w-full rounded-lg border bg-muted px-3 py-2 font-mono text-sm"
          />

          <button className="rounded-lg border px-4 py-2 text-sm">
            Copy
          </button>
        </div>

        <p className="text-xs text-muted-foreground">
          Example usage:
          <code className="ml-1 rounded bg-muted px-1 py-0.5">
            Authorization: Bearer YOUR_API_KEY
          </code>
        </p>
      </div>

      {/* Webhooks */}
      <div className="rounded-xl border p-6 space-y-4">
        <h2 className="font-medium">Webhooks</h2>

        <div>
          <label className="text-sm font-medium">
            Webhook endpoint URL
          </label>
          <input
            placeholder="https://yourapp.com/webhooks/mailflow"
            className="mt-1 w-full rounded-lg border px-3 py-2 text-sm"
          />
        </div>

        <div className="space-y-2 text-sm">
          <p className="font-medium">Events sent</p>
          <ul className="list-disc pl-5 text-muted-foreground">
            <li>campaign.sent</li>
            <li>email.opened</li>
            <li>email.clicked</li>
            <li>campaign.failed</li>
          </ul>
        </div>

        <button className="rounded-lg bg-primary px-4 py-2 text-sm text-primary-foreground">
          Save webhook
        </button>
      </div>

      {/* Danger Zone */}
      <section className="rounded-xl border border-destructive/30 p-6 space-y-4">
        <h2 className="font-medium text-destructive">
          Rotate API Key
        </h2>

        <p className="text-sm text-muted-foreground">
          Rotating your API key will invalidate the old one immediately.
        </p>

        <button className="rounded-lg bg-destructive px-4 py-2 text-sm text-white">
          Generate new key
        </button>
      </section>
    </div>
  )
}
