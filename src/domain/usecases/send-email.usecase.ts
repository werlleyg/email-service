import { type EmailProviderService } from "../interfaces/services";
import { type SendEmailUseCase } from "../interfaces/usecases";
import { UndefinedException } from "../exceptions";

class ImplSendEmailUseCase implements SendEmailUseCase {
  constructor(private readonly emailServices: EmailProviderService[]) {}

  async exec(params: SendEmailUseCase.Input): Promise<SendEmailUseCase.Output> {
    if (this.emailServices.length === 0) {
      throw new UndefinedException(
        "No email service was able to send the email.",
      );
    }

    const { message, ...rest } = params;

    const data: EmailProviderService.SendMail.Input = {
      ...rest,
      body: message,
    };

    return await this._iterateEmailServices(data);
  }

  async _iterateEmailServices(
    data: EmailProviderService.SendMail.Input,
  ): Promise<SendEmailUseCase.Output> {
    for (const emailService of this.emailServices) {
      const idx = this.emailServices.indexOf(emailService);
      const result = await emailService.sendEmail(data);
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
