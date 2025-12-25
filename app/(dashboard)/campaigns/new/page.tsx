"use client"

import { useEditor, EditorContent } from "@tiptap/react"
import StarterKit from "@tiptap/starter-kit"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { CampaignPreviewModal } from "@/components/campaigns/campaign-preview-modal"
import { DropdownMenuItem } from "@/components/ui/dropdown-menu"
import { TemplateSelector } from "@/components/campaigns/template-selector"
import { AIEmailWriter } from "@/components/campaigns/ai-email-writer"


export default function NewCampaignPage() {
  const editor = useEditor({
    extensions: [StarterKit],
    content: "<p>Start writing your email...</p>",
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">New Campaign</h1>
          <p className="text-sm text-muted-foreground">
            Create and send an email campaign
          </p>
        </div>

       <div className="flex gap-2">
  <TemplateSelector
    onSelect={(html) => editor?.commands.setContent(html)}
  />
  <Button variant="outline">Save Draft</Button>
  <Button>Send Campaign</Button>
  <AIEmailWriter
  onGenerate={(subject, html) => {
    editor?.commands.setContent(html)
    // setSubject(subject) ← hook this to your subject input
  }}
/>

</div>

      </div>

      <Separator />

      {/* Campaign Meta */}
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className="text-sm font-medium">Campaign Name</label>
          <Input placeholder="e.g. Welcome Email" />
        </div>

        <div>
          <label className="text-sm font-medium">Subject Line</label>
          <Input placeholder="Your subject line" />
        </div>
      </div>

      {/* Editor */}
      <div className="rounded-lg border bg-background">
        <EditorToolbar editor={editor} />
        <Separator />
        <EditorContent
          editor={editor}
          className="prose max-w-none p-4 focus:outline-none"
        />
      </div>

      {/* Footer Actions */}
      {/* <div className="flex justify-end gap-2">
        <Button variant="outline">Preview</Button>
        <Button>Schedule</Button>
      </div> */}
    <CampaignPreviewModal
  subject="Welcome to MailCraft 🎉"
  html={editor?.getHTML() || "<p>No content</p>"}
/>



    </div>
  )
}
function EditorToolbar({ editor }: { editor: any }) {
  if (!editor) return null

  return (
    <div className="flex flex-wrap gap-1 p-2">
      <Button
        size="sm"
        variant={editor.isActive("bold") ? "default" : "outline"}
        onClick={() => editor.chain().focus().toggleBold().run()}
      >
        Bold
      </Button>

      <Button
        size="sm"
        variant={editor.isActive("italic") ? "default" : "outline"}
        onClick={() => editor.chain().focus().toggleItalic().run()}
      >
        Italic
      </Button>

      <Button
        size="sm"
        variant="outline"
        onClick={() =>
          editor.chain().focus().setParagraph().run()
        }
      >
        P
      </Button>

      <Button
        size="sm"
        variant="outline"
        onClick={() =>
          editor.chain().focus().toggleHeading({ level: 2 }).run()
        }
      >
        H2
      </Button>
    </div>
  )
}
