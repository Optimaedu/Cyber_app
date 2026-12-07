import { Router } from "express";
import { allGamesController, getGameBySlugController, saveGamesController } from "../controller/games.controller.js";
import { validate } from "../middleware/validate.js";

const router = Router()

router.get('/', validate, allGamesController)
router.post("/", validate, saveGamesController)
router.get("/:slug", validate, getGameBySlugController)

export default router;