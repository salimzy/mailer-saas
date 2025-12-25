"use client"

export default function SettingsPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold">Settings</h1>
        <p className="text-sm text-muted-foreground">
          Manage your account and preferences
        </p>
      </div>

      {/* Profile */}
      <section className="rounded-xl border p-6 space-y-4">
        <h2 className="text-lg font-medium">Profile</h2>

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="text-sm font-medium">Full name</label>
            <input
              className="mt-1 w-full rounded-lg border px-3 py-2 text-sm"
              placeholder="Saliman Adekunle"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Email address</label>
            <input
              className="mt-1 w-full rounded-lg border px-3 py-2 text-sm"
              placeholder="you@mailflow.ai"
            />
          </div>
        </div>

        <button className="rounded-lg bg-primary px-4 py-2 text-sm text-primary-foreground">
          Save changes
        </button>
      </section>

      {/* Email Preferences */}
      <section className="rounded-xl border p-6 space-y-4">
        <h2 className="text-lg font-medium">Email Preferences</h2>

        <div className="space-y-3 text-sm">
          <label className="flex items-center gap-2">
            <input type="checkbox" defaultChecked />
            Product updates
          </label>

          <label className="flex items-center gap-2">
            <input type="checkbox" defaultChecked />
            Campaign performance reports
          </label>

          <label className="flex items-center gap-2">
            <input type="checkbox" />
            Marketing emails
          </label>
        </div>

        <button className="rounded-lg border px-4 py-2 text-sm">
          Update preferences
        </button>
      </section>

      {/* Password */}
      <section className="rounded-xl border p-6 space-y-4">
        <h2 className="text-lg font-medium">Change Password</h2>

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="text-sm font-medium">New password</label>
            <input
              type="password"
              className="mt-1 w-full rounded-lg border px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Confirm password</label>
            <input
              type="password"
              className="mt-1 w-full rounded-lg border px-3 py-2 text-sm"
            />
          </div>
        </div>

        <button className="rounded-lg bg-primary px-4 py-2 text-sm text-primary-foreground">
          Update password
        </button>
      </section>

      {/* Danger Zone */}
      <section className="rounded-xl border border-destructive/30 p-6 space-y-4">
        <h2 className="text-lg font-medium text-destructive">
          Danger Zone
        </h2>

        <p className="text-sm text-muted-foreground">
          Deleting your account is permanent and cannot be undone.
        </p>

        <button className="rounded-lg bg-destructive px-4 py-2 text-sm text-white">
          Delete account
        </button>
      </section>
    </div>
  )
}
