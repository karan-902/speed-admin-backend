import { HttpExecption } from "./HttpExecption";

export default class BadRequestException extends HttpExecption {
  constructor(
    message: string,
    statusCode: number,
    type: string = "invalid request error",
  ) {
    super(message, statusCode, new Error().stack as string, type);
  }
}
