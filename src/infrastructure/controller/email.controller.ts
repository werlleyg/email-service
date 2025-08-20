import { Request, Response } from "express";
import { type SendEmailUseCase } from "../../domain/interfaces/usecases";
import { ValidateBody } from "../decorators";
import { sendEmailSchema } from "./validators";

class EmailController {
  constructor(private readonly sendEmailUseCase: SendEmailUseCase) {}

  @ValidateBody(sendEmailSchema)
  async sendEmail(request: Request, response: Response): Promise<any> {
    const inputDto: SendEmailUseCase.Input = request.body;

    const result = await this.sendEmailUseCase.exec(inputDto);

    return response.status(200).json(result);
  }
}

export { EmailController };
