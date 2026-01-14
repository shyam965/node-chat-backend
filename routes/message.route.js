import { Router } from "express";
import { getMessageController, messageController } from "../controllers/message.controller.js";

import isAuthenticated from "../middleware/isAuthenticated.js";
const router=Router()
router.post("/send/:id",isAuthenticated,messageController)
router.get("/:id",isAuthenticated,getMessageController)




export default router