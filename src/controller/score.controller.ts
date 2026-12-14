import type { Request, Response } from "express";
import { addScore, deleteAllScore, deleteOneScore } from "../model/score.model.js";


export async function addScoreController(req:Request, res:Response) {
    try {
        await addScore(req.body)
        res.status(200).json({msg: "Score added"})
    } catch (error) {
        res.status(500).json({msg: "Database Errors"})
    }
}

export async function deleteAllScoreController(req:Request, res:Response) {
    try {
        await deleteAllScore(req.body.player_id)
        res.status(200).json({msg: "All scores deleted"})
    } catch (error) {
        res.status(500).json({msg: "Database Errors"})
    }
}

export async function deleteOneScoreController(req:Request, res:Response) {
    try {
        await deleteOneScore(req.body.id, req.body.player_id)
        res.status(200).json({msg: "Score deleted"})
    } catch (error) {
        res.status(500).json({msg: "Database Errors"})
    }
}
