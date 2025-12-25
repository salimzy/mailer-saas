"use client"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Separator } from "@/components/ui/separator"

type CampaignPreviewProps = {
  subject: string
  from?: string
  html: string
}

export function CampaignPreviewModal({
  subject,
  from = "MailCraft <no-reply@mailcraft.com>",
  html,
}: CampaignPreviewProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Preview</Button>
      </DialogTrigger>

      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle>Email Preview</DialogTitle>
        </DialogHeader>

        {/* Email Meta */}
        <div className="space-y-2 text-sm">
          <p>
            <span className="font-medium">From:</span> {from}
          </p>
          <p>
            <span className="font-medium">Subject:</span> {subject}
          </p>
        </div>

        <Separator />

        {/* Email Body */}
        <div className="max-h-[60vh] overflow-y-auto rounded-md border bg-muted/30 p-4">
          <div
            className="prose max-w-none bg-white p-6 rounded-md"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        </div>
      </DialogContent>
    </Dialog>
  )
}
