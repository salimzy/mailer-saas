import { prisma } from "@/lib/prisma"

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const campaignId = searchParams.get("c")

  if (campaignId) {
    await prisma.campaignEvent.create({
      data: {
        campaignId,
        type: "OPEN",
      },
    })
  }

  // 1x1 transparent pixel
  return new Response(
    Buffer.from(
      "R0lGODlhAQABAPAAAP///wAAACH5BAAAAAAALAAAAAABAAEAAAICRAEAOw==",
      "base64"
    ),
    {
      headers: { "Content-Type": "image/gif" },
    }
  )
}
