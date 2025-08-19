import { Router } from "express";
import { ImplHealthUseCase } from "../../domain/usecases/health.usecase";
import { HealthController } from "../../infrastructure/controller/health.controller";

const healthUseCase = new ImplHealthUseCase();
const healthController = new HealthController(healthUseCase);

const healthRouter = Router();
healthRouter.get("/", healthController.getStatus.bind(healthController));

export { healthRouter };
