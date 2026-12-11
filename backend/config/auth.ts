import { betterAuth } from "better-auth";
import { drizzleAdapter } from "@better-auth/drizzle-adapter/relations-v2";
import db from "./drizzle.ts";
import * as schema from "../db/schema.ts";
import emailjs from "@emailjs/nodejs";

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: "pg", // or "mysql", "sqlite"
    schema: { ...schema },
  }),
  trustedOrigins: ["*"],
  emailAndPassword: {
    enabled: true,

    sendResetPassword: async ({ user, token }) => {
      // console.log(`${process.env.HOME_DOMAIN}/reset-password?token=${token}`);
      const templateParams = {
        name: "Trnidad James",
        link: `${process.env.HOME_DOMAIN}/reset-password?token=${token}`,
        email: user.email,
      };
      await emailjs
        .send("test_project_service", "template_reset", templateParams, {
          // publicKey: process.env.EMAILJS_PUBLIC_KEY,
          // privateKey: process.env.EMAILJS_PRIVATE_KEY,
        })
        .then(
          (response) => {
            console.log("SUCCESS!", response.status, response.text);
          },
          (error) => {
            console.log("FAILED...", error);
          },
        );
    },
  },
  session: {
    cookieCache: {
      enabled: true,
      maxAge: 60 * 60, // Cache duration in seconds (1 hour)
    },
  },
});
