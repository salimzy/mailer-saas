import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function POST(req: Request) {
  const { campaignId, scheduledAt } = await req.json()

  await prisma.campaign.update({
    where: { id: campaignId },
    data: {
      status: "Scheduled",
      scheduledAt: new Date(scheduledAt),
    },
  })

  return NextResponse.json({ success: true })
}
