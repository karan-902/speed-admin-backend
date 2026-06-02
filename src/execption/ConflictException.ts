import { HttpExecption } from "./HttpExecption";

export default class ConflictException extends HttpExecption {
    constructor(message: string, type: string = "conflict") {
        super(message, 409, new Error().stack as string, type);
    }
}
