import noteController from "../controllers/noteController.ts";
import { Router } from "express";

const noteRouter = Router();

noteRouter.route("/").get(noteController.getAllNotes);

export default noteRouter;
