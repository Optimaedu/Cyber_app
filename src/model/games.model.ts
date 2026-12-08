import db from "../config/db.js";
//databas


//typ
type Games = {
    client_id: number,
    slug: Text,
    title: string,
    max_score: number
} 

// hämtar alla spel
export async function getAllgames() {
    try {
        const {rows} = await db.query("SELECT title, max_score, slug FROM games")
        return rows
    } catch (error) {
        throw error
    }
}

// sparar ett spel
export async function saveGame(data:Games, client_id:string){
    try {
        const {rows} = await db.query("INSERT INTO games (client_id, slug, title, max_score) VALUES ($1, $2, $3, $4)", [client_id, data.slug, data.title, data.max_score ])
        return rows
    } catch (error) {
        throw error
    }
}

//hämtar ett specifikt spel /:slug
export async function getGameBySlug(slug:string) {
    try {
        const {rows} = await db.query("SELECT title, max_score FROM games WHERE slug = $1", [slug])
        return rows ?? null
    } catch (error) {
        console.log(error)
        throw error
    }
}