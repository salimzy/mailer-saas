import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function POST(req: Request) {
  const { contacts } = await req.json()

  const formatted = contacts
    .filter((c: any) => c.email)
    .map((c: any) => ({
      email: c.email,
      name: c.name || "",
    }))

  await prisma.contact.createMany({
    data: formatted,
    skipDuplicates: true,
  })

  return NextResponse.json({ success: true })
}
// model Contact {
//   id        String   @id @default(cuid())
//   email     String   @unique
//   name      String?
//   createdAt DateTime @default(now())
// }
