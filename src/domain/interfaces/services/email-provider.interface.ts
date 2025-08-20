import { type Either } from "../../../shared/either";
import { type BaseException } from "../../exceptions";

interface EmailProviderService {
  sendEmail: (
    params: EmailProviderService.SendMail.Input,
  ) => Promise<EmailProviderService.SendMail.Output>;
}

namespace EmailProviderService.SendMail {
  export type Input = {
    to: string;
    subject: string;
    body: string;
  };

  export type Output = Either<
    BaseException,
    {
      id: string;
    }
  >;
}

export type { EmailProviderService };
