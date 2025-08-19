import { EmailProviderService } from "../interfaces/services";
import { SendEmailUseCase } from "../interfaces/usecases";
import { UndefinedException } from "../exceptions";

class ImplSendEmailUseCase implements SendEmailUseCase {
  constructor(private emailServices: EmailProviderService[]) {}

  async exec(
    params: SendEmailUseCase.params,
  ): Promise<SendEmailUseCase.result> {
    if (this.emailServices.length === 0) {
      throw new UndefinedException(
        "No email service was able to send the email.",
      );
    }

    const { message, ...rest } = params;

    const payload: EmailProviderService.Params = {
      ...rest,
      body: message,
    };

    return this._iterateEmailServices(payload);
  }

  async _iterateEmailServices(
    payload: EmailProviderService.Params,
  ): Promise<SendEmailUseCase.result> {
    for (const emailService of this.emailServices) {
      const idx = this.emailServices.indexOf(emailService);
      const result = await emailService.sendEmail(payload);
      if (result.isLeft()) {
        console.log(
          `Email service ${emailService.constructor.name} failed:`,
          result.value,
        );

        if (idx < this.emailServices.length - 1) continue;
        throw result.value;
      }

      return result.value;
    }

    throw new UndefinedException(
      "No email service was able to send the email.",
    );
  }
}

export { ImplSendEmailUseCase };
