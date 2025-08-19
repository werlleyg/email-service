interface SendEmailUseCase {
  exec(params: SendEmailUseCase.params): Promise<SendEmailUseCase.result>;
}

namespace SendEmailUseCase {
  export type params = {
    to: string;
    subject: string;
    message: string;
  };

  export type result = {
    id: string;
  };
}

export { SendEmailUseCase };
