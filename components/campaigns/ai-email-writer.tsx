"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export function AIEmailWriter({
  onGenerate,
}: {
  onGenerate: (subject: string, html: string) => void
}) {
  const [prompt, setPrompt] = useState("")
  const [tone, setTone] = useState("professional")
  const [loading, setLoading] = useState(false)

  async function handleGenerate() {
    setLoading(true)

    const res = await fetch("/api/ai/write-email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt, tone }),
    })

    const data = await res.json()
    setLoading(false)

    onGenerate(data.subject, data.html)
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">AI Writer ✨</Button>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>AI Email Writer</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <Textarea
            placeholder="Describe what this email is about..."
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
          />

          <Select value={tone} onValueChange={setTone}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="professional">Professional</SelectItem>
              <SelectItem value="friendly">Friendly</SelectItem>
              <SelectItem value="sales">Sales</SelectItem>
              <SelectItem value="excited">Excited</SelectItem>
            </SelectContent>
          </Select>

          <Button
            className="w-full"
            onClick={handleGenerate}
            disabled={loading}
          >
            {loading ? "Generating..." : "Generate Email"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
