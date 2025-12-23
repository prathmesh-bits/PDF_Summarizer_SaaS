// user.ts
import { plans } from "@/utils/constants";
import { getDbConnection } from "./db";
import { getUseruploadCount } from "./summaries";

export async function getPriceIdForActiveUser(email: string) {
  const sql = await getDbConnection();

  // Example query - adjust table/column names as per your schema
  const query = await sql`
    SELECT price_id 
    FROM users 
    WHERE email = ${email} and status='active'
  `;

  return query?.[0]?.price_id || null // Return the plan field
}













// ✅ Define a proper return type
type UploadLimitResult = {
  hasReachUploadLimit: boolean;
  uploadLimit: number;
};

// ✅ New function
export async function hasReachUploadLimit(userId: string): Promise<UploadLimitResult> {
  const sql = await getDbConnection();

  // Example: Assuming you store user uploads in `uploads` table
  const uploadCount = await getUseruploadCount(userId);

  // get user's current plan priceId
  const priceId = await getPriceIdForActiveUser(userId);

  // check if user is Pro
  const isPro = plans.find((plan) => plan.priceId === priceId)?.id === "pro";

  // set limit based on plan
  const uploadLimit: number = isPro ? 1000 : 5;

  return {
    hasReachUploadLimit: uploadCount >= uploadLimit,
    uploadLimit,
  };
}
