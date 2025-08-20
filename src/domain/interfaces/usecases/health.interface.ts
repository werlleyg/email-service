interface HealthUseCase {
  exec: () => Promise<HealthUseCase.Output>;
}

namespace HealthUseCase {
  export type Output = {
    uptime: number;
    status: string;
    timestamp: string;
    version: string;
  };
}

export type { HealthUseCase };
