interface HealthUseCase {
  exec(): Promise<HealthUseCase.result>;
}

namespace HealthUseCase {
  export type result = {
    uptime: number;
    status: string;
    timestamp: string;
    version: string;
  };
}

export { HealthUseCase };
