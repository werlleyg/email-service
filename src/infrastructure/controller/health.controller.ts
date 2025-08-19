import { Request, Response } from "express";
import { HealthUseCase } from "../../domain/interfaces/usecases";
import { ValidateBody } from "../decorators";

class HealthController {
  constructor(private readonly healthUseCase: HealthUseCase) {}

  async getStatus(request: Request, response: Response): Promise<any> {
    const result = await this.healthUseCase.exec();

    return response.status(200).json(result);
  }
}

export { HealthController };
