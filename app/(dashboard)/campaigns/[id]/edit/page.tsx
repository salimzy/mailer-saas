"use client"

export default function EditCampaignPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Edit Campaign</h1>
          <p className="text-sm text-muted-foreground">
            Update campaign details before sending
          </p>
        </div>

        <div className="flex gap-2">
          <button className="rounded-lg border px-4 py-2 text-sm">
            Save draft
          </button>
          <button className="rounded-lg bg-primary px-4 py-2 text-sm text-primary-foreground">
            Schedule / Send
          </button>
        </div>
      </div>

      {/* Campaign Settings */}
      <div className="grid gap-6 md:grid-cols-3">
        {/* Left: Settings */}
        <div className="md:col-span-1 space-y-6">
          <div className="rounded-xl border p-4 space-y-4">
            <h2 className="font-medium">Campaign Info</h2>

            <div>
              <label className="text-sm font-medium">Campaign name</label>
              <input
                className="mt-1 w-full rounded-lg border px-3 py-2 text-sm"
                placeholder="December product launch"
              />
            </div>

            <div>
              <label className="text-sm font-medium">From name</label>
              <input
                className="mt-1 w-full rounded-lg border px-3 py-2 text-sm"
                placeholder="Mailflow AI"
              />
            </div>

            <div>
              <label className="text-sm font-medium">From email</label>
              <input
                className="mt-1 w-full rounded-lg border px-3 py-2 text-sm"
                placeholder="hello@mailflow.ai"
              />
            </div>

            <div>
              <label className="text-sm font-medium">Subject line</label>
              <input
                className="mt-1 w-full rounded-lg border px-3 py-2 text-sm"
                placeholder="We just launched something new 🚀"
              />
            </div>
          </div>

          {/* Audience */}
          <div className="rounded-xl border p-4 space-y-4">
            <h2 className="font-medium">Audience</h2>

            <select className="w-full rounded-lg border px-3 py-2 text-sm">
              <option>All contacts</option>
              <option>Newsletter subscribers</option>
              <option>Paying users</option>
            </select>
          </div>
        </div>

        {/* Right: Email Editor */}
        <div className="md:col-span-2">
          <div className="rounded-xl border p-4 h-full">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-medium">Email Content</h2>

              <div className="flex gap-2">
                <button className="rounded-md border px-3 py-1 text-xs">
                  AI rewrite
                </button>
                <button className="rounded-md border px-3 py-1 text-xs">
                  Templates
                </button>
              </div>
            </div>

            <textarea
              className="h-[420px] w-full resize-none rounded-lg border p-3 text-sm"
              placeholder="Write your email content here..."
            />
          </div>
        </div>
      </div>
    </div>
  )
}
