import { type Request, type Response } from "express";

const getAllNotes =  (_req: Request, res: Response) => {

    console.log("Effergy");
    res.end();
    
};

export default { getAllNotes };