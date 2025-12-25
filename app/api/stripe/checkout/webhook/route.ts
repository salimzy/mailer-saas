import Stripe from "stripe"
import { prisma } from "@/lib/prisma"

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!)

export async function POST(req: Request) {
  const body = await req.text()
  const sig = req.headers.get("stripe-signature")!

  const event = stripe.webhooks.constructEvent(
    body,
    sig,
    process.env.STRIPE_WEBHOOK_SECRET!
  )

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session

    await prisma.user.update({
      where: { stripeCustomerId: session.customer as string },
      data: { plan: "PRO" },
    })
  }

  if (event.type === "customer.subscription.deleted") {
    await prisma.user.update({
      where: { stripeCustomerId: event.data.object.customer as string },
      data: { plan: "FREE" },
    })
  }

  return Response.json({ received: true })
}
