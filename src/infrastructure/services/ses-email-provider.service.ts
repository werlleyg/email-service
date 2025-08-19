import { ExternalServiceException } from "../../domain/exceptions";
import { EmailProviderService } from "../../domain/interfaces/services";
import { left, right } from "../../shared/either";

import AWS from "aws-sdk";
import { AppConfig } from "../../shared/config/environment";

const _API_VERSION = "2010-12-01";

class SesEmailProviverService implements EmailProviderService {
  constructor() {
    this._init();
  }

  _emailProvider?: AWS.SES;

  _init() {
    AWS.config.update({
      region: AppConfig.AWS_REGION,
      accessKeyId: AppConfig.AWS_ACCESS_KEY_ID,
      secretAccessKey: AppConfig.AWS_SECRET_ACCESS_KEY,
    });

    this._emailProvider = new AWS.SES({ apiVersion: _API_VERSION });
  }

  _createParams(params: EmailProviderService.Params) {
    return {
      Destination: {
        ToAddresses: [
          params.to,
          /* more items */
        ],
      },
      Message: {
        Body: {
          /* required */
          // Html: {
          //   Charset: "UTF-8",
          //   Data: "HTML_FORMAT_BODY",
          // },
          Text: {
            Charset: "UTF-8",
            Data: params.body,
          },
        },
        Subject: {
          Charset: "UTF-8",
          Data: params.subject,
        },
      },
      Source: AppConfig.AWS_SES_EMAIL,
    };
  }

  async sendEmail(
    params: EmailProviderService.Params,
  ): Promise<EmailProviderService.Result> {
    const sesParams = this._createParams(params);
    try {
      const sendPromise = this._emailProvider!.sendEmail(sesParams).promise();
      const result = await sendPromise;
      return right({ id: result.MessageId });
    } catch (error: any) {
      error as AWS.AWSError;
      return Promise.resolve(
        left(new ExternalServiceException(error.message, error.stack)),
      );
    }
  }
}

export { SesEmailProviverService };
