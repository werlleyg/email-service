import { Either } from "../../../shared/either";
import { BaseException } from "../../exceptions";

interface EmailProviderService {
  sendEmail(
    params: EmailProviderService.Params,
  ): Promise<EmailProviderService.Result>;
}

namespace EmailProviderService {
  export type Params = {
    to: string;
    subject: string;
    body: string;
  };

  export type Result = Either<
    BaseException,
    {
      id: string;
    }
  >;
}

export { EmailProviderService };
