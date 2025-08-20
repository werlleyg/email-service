import { type AxiosError } from "axios";
import { ExternalServiceException } from "../../domain/exceptions";
import { type EmailProviderService } from "../../domain/interfaces/services";
import { left, right } from "../../shared/either";

import { AppConfig } from "../../shared/config/environment";
import { MailtrapClient } from "mailtrap";

class MailtrapEmailProviverService implements EmailProviderService {
  constructor() {
    this._init();
  }

  _emailProvider?: MailtrapClient;

  _init() {
    this._emailProvider = new MailtrapClient({
      token: AppConfig.MAILTRAP_TOKEN,
    });
  }

  _createParams(params: EmailProviderService.SendMail.Input) {
    const { body, subject, to } = params;
    return {
      from: {
        name: AppConfig.MAILTRAP_SENDER_NAME,
        email: AppConfig.MAILTRAP_SENDER_EMAIL,
      },
      to: [{ email: to }],
      subject,
      text: body,
    };
  }

  async sendEmail(
    params: EmailProviderService.SendMail.Input,
  ): Promise<EmailProviderService.SendMail.Output> {
    const mailtrapParams = this._createParams(params);
    try {
      const result = await this._emailProvider.send(mailtrapParams);

      return right({ id: result.message_ids[0] });
    } catch (error: any) {
      error as AxiosError;
      console.error("Mailtrap send error:", error);
      return await Promise.resolve(
        left(new ExternalServiceException(error.message, error.stack)),
      );
    }
  }
}

export { MailtrapEmailProviverService };
