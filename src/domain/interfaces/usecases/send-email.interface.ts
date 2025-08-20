interface SendEmailUseCase {
  exec: (params: SendEmailUseCase.Input) => Promise<SendEmailUseCase.Output>;
}

namespace SendEmailUseCase {
  export type Input = {
    to: string;
    subject: string;
    message: string;
  };

  export type Output = {
    id: string;
  };
}

export type { SendEmailUseCase };
