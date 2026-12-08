import { type Request, type Response } from "express";
import { fromNodeHeaders } from "better-auth/node";
import { auth } from "../../config/auth.ts";
import db from "../../config/drizzle.ts";
import { note } from "../../db/schema.ts";
import { eq } from "drizzle-orm";

const getAllNotes = async (req: Request, res: Response) => {
  const session = await auth.api.getSession({
    headers: fromNodeHeaders(req.headers),
  });
  console.log({ session });
  let allNotes;
  if (session) {
    allNotes = await db
      .select()
      .from(note)
      .where(eq(note.userId, session.user.id));
  }
  res.json(allNotes);
};

export default { getAllNotes };
