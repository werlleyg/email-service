import { type NodeEnvEnum } from "./environment.enum";

export interface IConfig {
  NODE_ENV: NodeEnvEnum;
  PORT: number;
  // AWS variables
  AWS_REGION: string;
  AWS_ACCESS_KEY_ID: string;
  AWS_SECRET_ACCESS_KEY: string;
  AWS_SES_EMAIL: string;
  // Mailtrap variables
  MAILTRAP_TOKEN: string;
  MAILTRAP_SENDER_EMAIL: string;
  MAILTRAP_SENDER_NAME: string;
}
