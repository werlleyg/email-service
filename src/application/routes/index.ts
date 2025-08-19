import { Router } from "express";
import { emailRouter } from "./email.routes";
import { healthRouter } from "./health.routes";

const router = Router();

router.use(healthRouter);
router.use(emailRouter);

export { router };
