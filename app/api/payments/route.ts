import { handleCheckoutSessionCompleted } from "@/lib/payments";
import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);
const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET!;

export async function POST(req: NextRequest) {
  const body = await req.text(); // ✅ must use text() for Stripe
  const sig = req.headers.get("stripe-signature")!;

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(body, sig, endpointSecret);

    console.log("Webhook received:", event.type);

    switch (event.type) {
      case "checkout.session.completed": {
        const sessionId = event.data.object.id as string;
        console.log("Payment success for session:", sessionId);

        // Retrieve full session
        const session = await stripe.checkout.sessions.retrieve(sessionId);

        // Retrieve line items separately
        const lineItems = await stripe.checkout.sessions.listLineItems(sessionId);
        const priceId = lineItems.data[0]?.price?.id;

        await handleCheckoutSessionCompleted({ session, stripe, priceId });
        break;
      }

      case "customer.subscription.deleted": {
        console.log('customer subscription deleted')
        const subscription = event.data.object;
              const subscriptionId = event.data.object.id as string;

              await handelSubscriptionDeleted({subscriptionId,stripe})


        console.log("Subscription deleted:", subscription);
  





        break;
      }

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }
  } catch (err: any) {
    console.error("Webhook signature verification failed.", err.message);
    return new NextResponse(`Webhook Error: ${err.message}`, { status: 400 });
  }

  return NextResponse.json({ received: true, status: "success" });
}
function handelSubscriptionDeleted(arg0: { subscriptionId: string; stripe: Stripe; }) {
  throw new Error("Function not implemented.");
}

