import { prisma } from "@/lib/prisma"
import { sendCampaignEmails } from "@/lib/email"

export async function GET() {
  const now = new Date()

  const campaigns = await prisma.campaign.findMany({
    where: {
      status: "Scheduled",
      scheduledAt: {
        lte: now,
      },
    },
  })

  for (const campaign of campaigns) {
    await sendCampaignEmails(campaign)

    await prisma.campaign.update({
      where: { id: campaign.id },
      data: { status: "Sent" },
    })
  }

  return Response.json({ sent: campaigns.length })
}
