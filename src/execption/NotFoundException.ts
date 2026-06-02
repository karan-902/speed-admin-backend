import { HttpExecption } from "./HttpExecption";

export default class NotFoundException extends HttpExecption {
    constructor(message: string, type: string = "not_found") {
        super(message, 404, new Error().stack as string, type);
    }
}
