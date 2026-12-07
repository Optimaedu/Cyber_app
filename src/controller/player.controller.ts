import type { Request, Response } from "express";
import { createPlayer } from "../model/player.model.js";


export async function createPlayerController(req:Request, res: Response) {
    try {
        const player = await createPlayer(req.body)
        return player
    } catch (error) {
        res.send(error)
    }
}   