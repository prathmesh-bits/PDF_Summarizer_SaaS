import Stripe from "stripe";
import { getDbConnection } from "./db";

/**
 * Handle subscription cancellation
 */
export async function handleSubscriptionDeleted({
  subscriptionId,
  stripe,
}: {
  subscriptionId: string;
  stripe: Stripe;
}) {
  console.log("Subscription deleted:", subscriptionId);

  try {
    const sql = await getDbConnection();

    // Get subscription from Stripe for customer reference
    const subscription = await stripe.subscriptions.retrieve(subscriptionId);
    const customerId = subscription.customer as string;

    // Find user linked to this customer
    const user = await sql`SELECT * FROM users WHERE customer_id = ${customerId}`;
    if (user.length === 0) {
      console.warn("No user found for canceled subscription:", subscriptionId);
      return;
    }

    // Update user status to "canceled"
    await sql`
      UPDATE users
      SET status = 'canceled'
      WHERE customer_id = ${customerId}
    `;

    console.log("User subscription canceled in DB:", user[0].email);
  } catch (error: any) {
    console.error(
      "Error handling subscription deleted:",
      error.stack || error
    );
  }
}

/**
 * Handle successful checkout session
 */
export async function handleCheckoutSessionCompleted({
  session,
  stripe,
  priceId,
}: {
  session: Stripe.Checkout.Session;
  stripe: Stripe;
  priceId?: string;
}) {
  console.log("Checkout session completed:", session);

  const customerId = session.customer as string;
  const customer = await stripe.customers.retrieve(customerId);

  if ("email" in customer && priceId) {
    const { email, name } = customer;
    const sql = await getDbConnection();

    console.log("Creating/Updating user:", email);

    await createOrUpdateUser({
      sql,
      email: email as string,
      fullName: (name as string) || "",
      customerId,
      priceId,
      status: "active",
    });

    console.log("Creating payment record for:", email);

    await createPayment({
      sql,
      session,
      priceId,
      userEmail: email as string,
    });
  }
}

/**
 * Create or update user in DB
 */
async function createOrUpdateUser({
  sql,
  email,
  fullName,
  customerId,
  priceId,
  status,
}: {
  sql: any;
  email: string;
  fullName: string;
  customerId: string;
  priceId: string;
  status: string;
}) {
  try {
    await sql`
      INSERT INTO users (email, full_name, customer_id, price_id, status)
      VALUES (${email}, ${fullName}, ${customerId}, ${priceId}, ${status})
      ON CONFLICT (email) DO UPDATE 
      SET full_name = EXCLUDED.full_name,
          customer_id = EXCLUDED.customer_id,
          price_id = EXCLUDED.price_id,
          status = EXCLUDED.status
    `;
  } catch (error: any) {
    console.error("Error creating or updating user:", error.stack || error);
  }
}

/**
 * Create or update payment record
 */
async function createPayment({
  sql,
  session,
  priceId,
  userEmail,
}: {
  sql: any;
  session: Stripe.Checkout.Session;
  priceId: string;
  userEmail: string;
}) {
  try {
    const { amount_total, id, status } = session;

    console.log("Inserting payment:", {
      amount_total,
      stripe_payment_id: id,
      priceId,
      userEmail,
      status,
    });

    await sql`
      INSERT INTO payments (amount, status, stripe_payment_id, price_id, user_email)
      VALUES (${amount_total}, ${status}, ${id}, ${priceId}, ${userEmail})
      ON CONFLICT (stripe_payment_id) DO UPDATE
      SET amount = EXCLUDED.amount,
          status = EXCLUDED.status,
          price_id = EXCLUDED.price_id,
          user_email = EXCLUDED.user_email
    `;
  } catch (error: any) {
    console.error("Error creating payment:", error.stack || error);
  }
}
