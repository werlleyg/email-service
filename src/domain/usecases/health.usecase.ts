import { type HealthUseCase } from "../interfaces/usecases";
import { UndefinedException } from "../exceptions";

class ImplHealthUseCase implements HealthUseCase {
  constructor() {}

  async exec(): Promise<HealthUseCase.Output> {
    const output: HealthUseCase.Output = {
      uptime: process.uptime(),
      status: "UP",
      timestamp: new Date().toISOString(),
      version: process.env.npm_package_version || "unknown",
    };
    return output;
  }
}

export { ImplHealthUseCase };
