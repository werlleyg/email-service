class BaseException {
  public name: string;
  public message: string;
  public statusCode: number;
  public stackTrace?: string;

  constructor(message: string, stackTrace?: string) {
    this.message = message;
    this.statusCode = 500;
    this.stackTrace = stackTrace;
    this.name = this.constructor.name;
  }
}

class BadRequestException extends BaseException {
  constructor(message: string = "Invalid request data", stackTrace?: string) {
    super(message, stackTrace);
    this.name = "BadRequestException";
    this.statusCode = 400;
  }
}

class UndefinedException extends BaseException {
  constructor(message: string = "Internal server error", stackTrace?: string) {
    super(message, stackTrace);
    this.name = "UndefinedException";
    this.statusCode = 500;
  }
}

class ExternalServiceException extends BaseException {
  constructor(message: string = "External service error", stackTrace?: string) {
    super(message, stackTrace);
    this.name = "ExternalServiceException";
    this.statusCode = 502;
  }
}

export {
  BaseException,
  BadRequestException,
  UndefinedException,
  ExternalServiceException,
};
