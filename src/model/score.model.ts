import db from "../config/db.js"

type Score = {
    player_id: number,
    score: number
}

export async function addScore(data: Score) {
    try {
        const score = await db.query("INSERT INTO scores (player_id, score) VALUES ($1,$2)", [data.player_id, data.score])
        return score
    } catch (error) {
        console.log(error)
        throw error
    }
}

export async function deleteAllScore(player_id:number) {
    try {
    const score = await db.query("DELETE FROM scores WHERE player_id = $1", [player_id])
    return score
    } catch (error) {
        console.log(error)
        throw error
    }
}

export async function deleteOneScore(id:number, player_id:number) {
    try {
    const score = await db.query("DELETE FROM scores WHERE player_id = $1 AND id = $2", [player_id, id])
    return score
    } catch (error) {
        console.log(error)
        throw error
    }
}
