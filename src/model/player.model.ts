import db from "../config/db.js"

interface Player {
    game_id: number,
    username: string
}

export async function createPlayer(data:Player) {
    try {
        const player =await db.query("INSERT INTO players(game_id, username) VALUES($1,$2)", [data.game_id, data.username])
        return player ?? null
    } catch (error) {
        console.log(error)
        return "Database error"
    }
}

export async function updatePlayer(data:Player) {
    try {
        const player =await db.query("UPDATE player SET username = $1 WHERE  ", [data.game_id, data.username])
        return player ?? null
    } catch (error) {
        console.log(error)
        return "Database error"
    }
}