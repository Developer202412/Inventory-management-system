
import { prisma } from "../lib/prisma.js";

async function testDatabaseConnection(): Promise<void> {
  try {
    console.log("Testing Neon PostgreSQL connection...");

    await prisma.$connect();

    const result = await prisma.$queryRaw<
      Array<{ database_time: Date; database_name: string }>
    >`
      SELECT
        NOW() AS database_time,
        current_database() AS database_name
    `;

    console.log("Database connection successful!");
    console.log("Database:", result[0]?.database_name);
    console.log("Database time:", result[0]?.database_time);
  } catch (error) {
    console.error("Database connection failed.");

    if (error instanceof Error) {
      console.error(error.message);
    }

    process.exitCode = 1;
  } finally {
    await prisma.$disconnect();
  }
}

void testDatabaseConnection();
