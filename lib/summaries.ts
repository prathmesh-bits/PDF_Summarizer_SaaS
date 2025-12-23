"use server"
// lib/summaries.ts
import { getDbConnection } from "@/lib/db";

// export type Summary = {
//   id: string;
//   title: string | null;
//   summary_text: string;
//   original_file_url: string;
//   createdAt: string;
//   status: string;
// };

export async function getSummaries(userId: string) {
  const sql = await getDbConnection();

  const summaries = await sql`
    SELECT 
   *
    FROM pdf_summaries
    WHERE user_id = ${userId}
    ORDER BY created_at DESC
  `;

  return summaries;
}

export async function getSummaryById(id: string) {
  try {
    const sql = await getDbConnection();
    const result = await sql`
      SELECT *
      FROM pdf_summaries
      WHERE id = ${id}
      LIMIT 1
    `;
    return result[0] || null;
  } catch (error) {
    console.error("❌ Error fetching summary:", error);
    return null;
  }
}


export async function getUseruploadCount(userId: string){
  const sql = await getDbConnection();
  const [result] = await sql`Select count(*) as count from pdf_summaries where user_id =${userId}`

  try{
    return result.count || 0
  }catch(err){
    console.log("eror fetchin user uplaod count" , err)
  }

}

