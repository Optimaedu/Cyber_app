import type { Request, Response } from "express";
import { getAllgames, getGameBySlug } from "../model/games.model.js";
import { saveGame } from "../model/games.model.js";


export async function allGamesController(req:Request, res:Response) {  
    try {
        const games = await getAllgames()
        if(games) {
            res.status(200).json(games)
        }
    } catch (error) {
         return res.status(500).json({
            msg: "Database error"
        });
    }

}

export async function saveGamesController(req:Request, res:Response) { 
    if(req.user?.id == undefined){
        res.status(401).json({msg: "Unauthorized"})
        return
    }
    try {
        const games = await saveGame(req.body, req.user?.id)
        if(games) {
            res.status(200).json(games)
        }
    } catch (error) {
         return res.status(500).json({
            msg: "Database error"
        });
    }

}

export async function getGameBySlugController(req:Request, res:Response) {
    if(!req.params.slug || typeof(req.params.slug) != "string" ) {
        return res.status(201).json({msg:"No slug"})
    }
    try {
        const game = await getGameBySlug(req.params.slug)
         if (!game || game.length == 0) {
            return res.status(404).json({
                msg: "Game not found"
            });
        }

        return res.status(200).json(game);
    } catch (error) {
        console.log(error)
         return res.status(500).json({
            msg: "Database error"
        });
    }
}