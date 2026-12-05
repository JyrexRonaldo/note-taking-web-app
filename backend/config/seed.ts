import data from "./../../frontend/src/data.ts";
import db from "./drizzle.ts";
import { note } from "../db/schema.ts";
import z from "zod";

const Note = z.object({
  id: z.coerce.string(),
  title: z.string(),
  content: z.string(),
  lastEdited: z.coerce.date(),
  isArchived: z.boolean(),
  userId: z.coerce.string(),
});

const allNotes = data.notes.map((note) => {
  return Note.parse({
    id: note.id,
    title: note.title,
    content: note.content,
    lastEdited: note.lastEdited,
    isArchived: note.isArchived,
    userId: "HZIqs8wlSysDEgld3ruFrP4shZgS2SvB",
  });
});

async function populateDb() {
  await db.insert(note).values(allNotes);
}

await populateDb();