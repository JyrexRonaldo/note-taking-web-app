import { type Request, type Response } from "express";

const getAllNotes =  (_req: Request, res: Response) => {

    console.log("Effergy");
    res.end();
//     const user = LoggedInUserSchema.parse(req.user)[0];

//   if (user !== undefined) {
//     const allData = await db.transaction(async (tx) => {
//       const allTags = await tx
//         .select({
//           title: bookmarksTagsTable.tagId,
//           count: sql<number>`cast(count(${bookmarksTagsTable.tagId}) as int)`,
//         })
//         .from(bookmarksTagsTable)
//         .where(eq(bookmarksTagsTable.userId, user.id))
//         .groupBy(bookmarksTagsTable.tagId);

//       const allBookmarks = await tx
//         .select({
//           bookmarksTable,
//           tags: sql<string>`string_agg(${tagsTable.title}, ',')`.as("tags"),
//         })
//         .from(bookmarksTagsTable)
//         .innerJoin(
//           bookmarksTable,
//           eq(bookmarksTable.id, bookmarksTagsTable.bookmarkId),
//         )
//         .innerJoin(tagsTable, eq(tagsTable.title, bookmarksTagsTable.tagId))
//         .where(eq(bookmarksTable.userId, user.id))
//         .groupBy(bookmarksTable.id)
//         .orderBy(bookmarksTable.id);

//       return { allBookmarks, allTags };
//     });
//     res.json(allData);
//   } else {
//     res.status(404).json({ message: "user not logged in" });
//   }
};

export default { getAllNotes };