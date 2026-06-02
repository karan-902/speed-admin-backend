import cloudinary from "../config/cloudinary.configuration";
import { ValidationChain } from "express-validator";
import AuthValidators from "../module/auth/auth.validator";
import { REGISTER_ENDPOINT } from "../config/constants";
import type {
    AccessTokenPayload,
    DecodedRefreshToken,
    RefreshTokenPayload,
} from "../module/auth/auth.types";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import type { Request, Response, CookieOptions, NextFunction } from "express";
import { IPaginate } from "./index.types";
export const now = () => BigInt(Date.now());
export const formateTime = (ms: number): string => {
    const date = new Date(ms);
    return date.toISOString();
};
export function addDays(timestamp: number, days: number): number {
    return timestamp + days * 24 * 60 * 60 * 1000;
}
const isProd = process.env.NODE_ENV === "production";
export const buildBigintValue = (value: number) => BigInt(value);
export const cookieOptions: CookieOptions = {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? "strict" : "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
    path: "/",
};

export const tokenExpiry = (token: string) => {
    const decoded = JWTUtils.verifyRefreshToken(token) as DecodedRefreshToken;
    return BigInt(decoded.exp! * 1000);
};

export const parseBigInt = (val?: string) =>
    val ? BigInt(val) : undefined;
export default class IndexUtils {
    static getEndpointValidator(
        endpoint: string,
    ): ValidationChain[] | undefined {
        switch (endpoint) {
            case REGISTER_ENDPOINT:
                return AuthValidators.registerValidator();
            default:
                return undefined;
        }
    }
    static async securePasswod(password: string): Promise<string> {
        return await bcrypt.hash(password, 10);
    }
    static preparePaginatedResponse<T extends { created_at: any }, R>({
        data,
        limit,
        mapper,
    }: IPaginate<T, R>) {
        if (data.length === 0) {
            return { has_more: false, object: null, data: [], page_id: null };
        }
        const hasMore = data.length > limit;
        const paginatedData = hasMore ? data.slice(0, limit) : data;
        const endingBefore = paginatedData[paginatedData.length - 1];
        const pageId = Number(endingBefore.created_at);
        return {
            has_more: hasMore,
            object: "list",
            data: paginatedData.map(mapper),
            page_id: pageId,
        };
    }
    static async verifyPassword(password: string, hashedPassword: string) {
        return await bcrypt.compare(password, hashedPassword);
    }
}

export class JWTUtils {
    static generateAccessToken(payload: AccessTokenPayload): string {
        return jwt.sign(payload, process.env.ACCESS_TOKEN_SECRET as string, {
            expiresIn: "1d",
        });
    }
    static generateRefreshToken(payload: RefreshTokenPayload): string {
        return jwt.sign(payload, process.env.REFRESH_TOKEN_SECRET as string, {
            expiresIn: "7d",
        });
    }
    static verifyAccessToken(token: string) {
        return jwt.verify(token, process.env.ACCESS_TOKEN_SECRET as string);
    }
    static verifyRefreshToken(token: string) {
        return jwt.verify(token, process.env.REFRESH_TOKEN_SECRET as string);
    }
}

export class DeleteUtils {
    static async deleteImage(
        req: Request<{}, {}, {}, { public_id: string }>,
        res: Response,
        next: NextFunction,
    ) {
        try {
            await cloudinary.uploader.destroy(req.query.public_id);
            return res.status(200).json({});
        } catch (error) {
            next(error);
        }
    }
}
