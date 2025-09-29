import { Router } from "express";
import { auth } from "../middleware/auth.js";
import { postSendTemplate } from "../controllers/templatesController.js";

const router = Router();

// POST /v1/messages/template
router.post("/template", auth, postSendTemplate);

export default router;
