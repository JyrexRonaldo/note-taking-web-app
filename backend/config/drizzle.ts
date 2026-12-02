import { loadEnvFile } from "node:process";
loadEnvFile();
import { drizzle } from "drizzle-orm/node-postgres";
import { relations } from "../db/schema.ts";

const db = drizzle(process.env.DATABASE_URL!, { relations: { ...relations } });

export default db;
