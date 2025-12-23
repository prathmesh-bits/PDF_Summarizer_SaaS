"use server";

import { toast } from "@/hooks/use-toast";
import { getDbConnection } from "@/lib/db";
import { currentUser } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { success } from "zod";


export async function deleteSummary({summaryId}:{summaryId:string}) {
  try {
    const user = await currentUser();
    const userId = user?.id;
    if(!userId){
        throw new Error('user not found')
    }
    const sql = await getDbConnection();

    // Execute DELETE query
    const result = await sql`
      DELETE FROM pdf_summaries
      WHERE id = ${summaryId} and user_id =${userId}
      RETURNING id
    `;
 if(result.length >0){

    revalidatePath('/dashboard')
    return {success :true}
 }
    // If no rows were returned, deletion failed
    
  } catch (error) {
    console.error("❌ Error deleting summary:", error);
    return {success :false}
  }
}
