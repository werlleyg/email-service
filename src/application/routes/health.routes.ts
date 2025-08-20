import { Router } from "express";
import { HealthController } from "../../infrastructure/controller";
import { ImplHealthUseCase } from "../../domain/usecases/health.usecase";

const healthUseCase = new ImplHealthUseCase();
const healthController = new HealthController(healthUseCase);

const healthRouter = Router();
healthRouter.get("/", healthController.getStatus.bind(healthController));

export { healthRouter };
