import { Router } from "express";
import { EmailController } from "../../infrastructure/controller";
import { ImplSendEmailUseCase } from "../../domain/usecases";
import {
  MailtrapEmailProviverService,
  SesEmailProviverService,
} from "../../infrastructure/services";

const sesEmailService = new SesEmailProviverService();
const mailtrapEmailService = new MailtrapEmailProviverService();
const emailServices = [sesEmailService, mailtrapEmailService];
const sendEmailUseCase = new ImplSendEmailUseCase(emailServices);
const emailController = new EmailController(sendEmailUseCase);

const emailRouter = Router();
emailRouter.post("/send", emailController.sendEmail.bind(emailController));

export { emailRouter };
