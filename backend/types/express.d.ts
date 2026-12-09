import { auth } from "../config/auth.ts";

type Session = typeof auth.$Infer.Session;

declare global {
  namespace Express {
    interface Request {
      user?: Session["user"] | null;
      session?: Session["session"] | null;
    }
  }
}
