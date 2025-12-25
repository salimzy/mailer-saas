import { prisma } from "@/lib/prisma"

export async function GET(
  _: Request,
  { params }: { params: { id: string } }
) {
  const events = await prisma.campaignEvent.groupBy({
    by: ["type"],
    where: { campaignId: params.id },
    _count: true,
  })

  return Response.json(events)
}
