import path from "path";
import dotenv from "dotenv";
import { NodeEnvEnum } from "./environment.enum";
import { z } from "zod";
import { type IConfig } from "./environment.interface";

const loadEnvConfig = (): void => {
  // Normalize NODE_ENV to uppercase before selecting the env file
  const rawNodeEnv = (process.env.NODE_ENV ?? "").toUpperCase() as NodeEnvEnum;
  const envFile = rawNodeEnv === NodeEnvEnum.PROD ? ".env" : ".env.local";

  dotenv.config({ path: path.resolve(process.cwd(), envFile) });
};

loadEnvConfig();

const envSchema = z
  .object({
    NODE_ENV: z
      .enum([NodeEnvEnum.DEV, NodeEnvEnum.PROD, NodeEnvEnum.TEST])
      .default(NodeEnvEnum.PROD)
      .transform((val) => val.toUpperCase() as NodeEnvEnum),
    PORT: z
      .string()
      .regex(/^\d+$/, { message: "PORT must be a number" })
      .transform(Number)
      .default(3000),
    // AWS variables
    AWS_REGION: z.string(),
    AWS_ACCESS_KEY_ID: z.string(),
    AWS_SECRET_ACCESS_KEY: z.string(),
    AWS_SES_EMAIL: z.string(),
    // Mailtrap variables
    MAILTRAP_TOKEN: z.string(),
    MAILTRAP_SENDER_EMAIL: z.string(),
    MAILTRAP_SENDER_NAME: z.string(),
  })
  .required();

const parsedEnv = envSchema.safeParse(process.env);

if (parsedEnv.error) {
  console.error("Environment variable error:", parsedEnv.error.format());
  process.exit(1);
}

export const AppConfig: IConfig = parsedEnv.data as IConfig;
