import { validationResult } from "express-validator";
import IndexUtils from "../utils/index.utils";
import { HttpExecption } from "../execption/HttpExecption";
import type { Request, Response, NextFunction } from "express";
import { Role } from "../../generated/prisma/enums";
import jwt from "jsonwebtoken";
import { DecodedAccessToken } from "../module/auth/auth.types";

interface AuthRequest extends Request {
    user?: DecodedAccessToken;
}

export default class IndexMiddleware {
    static handleValidationErrors(req: Request, res: Response, next: NextFunction) {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                message: "Validation failed",
                errors: errors.array().map((e) => ({
                    field: (e as any).path,
                    message: e.msg,
                })),
            });
        }
        next();
    }

    static async validateRequest(req: Request, res: Response, next: NextFunction) {
        const validators = IndexUtils.getEndpointValidator(req.path);
        if (!validators) return next();
        const results = await Promise.all(validators.map((v) => v.run(req)));
        if (results.every((r) => r.isEmpty())) return next();
        return res.status(400).json({
            message: "Validation failed",
            errors: results.flatMap((r) =>
                r.array().map((e) => ({ field: (e as any).path, message: e.msg })),
            ),
        });
    }

    static async errorHandler(
        error: Error,
        _req: Request,
        res: Response,
        _next: NextFunction,
    ) {
        if (error instanceof HttpExecption) {
            return res.status(error.statusCode).json({
                message: error.message,
                type: error.type,
            });
        }
        console.error(error);
        return res.status(500).json({
            message: "Internal server error",
            type: "server_error",
        });
    }

    static async authenticate(req: AuthRequest, res: Response, next: NextFunction) {
        const accessToken = req.headers.authorization;
        try {
            const decoded = jwt.verify(
                accessToken as string,
                process.env.ACCESS_TOKEN_SECRET as string,
            ) as unknown as DecodedAccessToken;
            req.user = decoded;
            return next();
        } catch (error: any) {
            if (error.name === "TokenExpiredError") {
                return res.status(401).json({
                    message: "Session expired, please log in again",
                    type: "token_expired",
                });
            }
            return res.status(401).json({
                message: "Invalid or missing access token",
                type: "invalid_token",
            });
        }
    }

    static authorize(...roles: Role[]) {
        return function (req: AuthRequest, res: Response, next: NextFunction) {
            if (!req.user) {
                return res.status(401).json({
                    message: "Unauthorized, please log in",
                    type: "unauthorized",
                });
            }
            if (!roles.includes(req.user.role)) {
                return res.status(403).json({
                    message: "Access denied, insufficient permissions",
                    type: "forbidden",
                });
            }
            next();
        };
    }
}
