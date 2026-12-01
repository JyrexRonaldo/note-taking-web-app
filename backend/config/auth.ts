import { betterAuth } from "better-auth";
import { drizzleAdapter } from '@better-auth/drizzle-adapter/relations-v2'; 
import db from "./drizzle.ts";

export const auth = betterAuth({
   database: drizzleAdapter(db, {
        provider: "pg", // or "mysql", "sqlite"
    }),
   emailAndPassword: { 
    enabled: true, 
  }, 
});