import { prisma } from "@/lib/prisma"

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const campaignId = searchParams.get("c")
  const url = searchParams.get("url")

  if (campaignId) {
    await prisma.campaignEvent.create({
      data: {
        campaignId,
        type: "CLICK",
      },
    })
  }

  return Response.redirect(url || "/")
}
