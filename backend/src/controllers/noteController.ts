import type { Request, Response } from "express";
import db from "../../config/drizzle.ts";
import { note } from "../../db/schema.ts";
import { eq } from "drizzle-orm";

const getAllNotes = async (req: Request, res: Response) => {
  let allNotes;
  if (req.user) {
    allNotes = await db.select().from(note).where(eq(note.userId, req.user.id));
  }
  if (allNotes) {
    res.json(allNotes);
  } else {
    res.json([]);
  }
};

export default { getAllNotes };
