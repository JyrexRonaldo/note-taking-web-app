import { loadEnvFile } from "node:process";
import express from "express";
import { type Request, type Response } from "express";
import { toNodeHandler } from "better-auth/node";
import { auth } from "../config/auth.ts";
import cors from "cors";
import noteRouter from "./routes/noteRouter.ts";
loadEnvFile();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({ origin: true, credentials: true }));

app.all("/api/auth/{*any}", toNodeHandler(auth));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/notes", noteRouter);
app.get("/", (_req: Request, res: Response) => {
  res.json("Hello backend");
});

app.listen(PORT, (error: unknown) => {
  const errorMessage = "Something went wrong, ";
  if (error instanceof Error) {
    console.log(errorMessage + error.message);
  }
  console.log(process.env.PORT);
  console.log(`My Express app - listening on port ${PORT}!`);
});
