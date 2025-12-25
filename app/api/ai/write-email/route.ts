import { NextResponse } from "next/server"
import OpenAI from "openai"
import { canUseAI } from "@/lib/limits"

if (!canUseAI(user.plan, user.aiCreditsUsed)) {
  return Response.json(
    { error: "AI limit reached. Upgrade plan." },
    { status: 403 }
  )
}

await prisma.user.update({
  where: { id: user.id },
  data: { aiCreditsUsed: { increment: 1 } },
})

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
})

export async function POST(req: Request) {
  const { prompt, tone } = await req.json()

  const completion = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content:
          "You are an expert email marketing copywriter. Return a subject and HTML email body.",
      },
      {
        role: "user",
        content: `Tone: ${tone}. Write an email about: ${prompt}`,
      },
    ],
  })

  const text = completion.choices[0].message.content || ""

  // Simple parsing (can improve later)
  const subject =
    text.match(/Subject:(.*)/i)?.[1]?.trim() ||
    "Your Email Subject"

  const html = `
    <p>${text.replace(/Subject:.*\n?/i, "").trim()}</p>
  `

  return NextResponse.json({ subject, html })
}
