import { neon } from '@neondatabase/serverless';

export async function getDbConnection() {
  try {
    if (!process.env.DATABASE_URL) {
      throw new Error("DATABASE_URL environment variable is not set.");
    }

    const sql = neon(process.env.DATABASE_URL);

return sql;

  } catch (error) {
    console.error("❌ Database Error:");
    throw error;
  }
}
