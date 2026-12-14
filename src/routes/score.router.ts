import { Router } from "express";
import { addScoreController, deleteAllScoreController, deleteOneScoreController } from "../controller/score.controller.js";
import { validate } from "../middleware/validate.js";

const router = Router()

router.post('/', validate, addScoreController)
router.delete('/all', validate, deleteAllScoreController)
router.delete('/:id', validate, deleteOneScoreController)

export default router;