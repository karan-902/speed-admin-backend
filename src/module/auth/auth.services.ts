import { prisma } from "../../../lib/prisma";
import BadRequestException from "../../execption/BadRequestException";
import type {
    IRegister,
    DecodedRefreshToken,
    IGenerateSession,
    ILogin,
    IRegisterRepsponseData,
    ILoginResponseData,
} from "./auth.types";
import IndexUtils, {
    buildBigintValue,
    JWTUtils,
    now,
    tokenExpiry,
} from "../../utils/index.utils";

import { registerUserSelectObj, loginUserSelectObj } from "./auth.constants";

export default class AuthService {
    static async registerUser(
        user: IRegister,
    ): Promise<IRegisterRepsponseData> {
        try {
            const isUserAlreadyExist = await prisma.user.findUnique({
                where: { email: user.email },
            });
            if (isUserAlreadyExist) {
                throw new BadRequestException(
                    "user with this email already exist",
                    409,
                );
            }

            return await prisma.user.create({
                data: {
                    first_name: user.first_name,
                    last_name: user.last_name,
                    email: user.email,
                    password: user.password,
                    phone: buildBigintValue(user.phone),
                    created_at: now(),
                    updated_at: now(),
                },
                select: registerUserSelectObj,
            });
        } catch (error) {
            throw error;
        }
    }

    static async loginUser(data: ILogin): Promise<ILoginResponseData> {
        try {
            const { email, password, user_agent, ip_address, device_name } =
                data;
            const existingUser = await prisma.user.findUnique({
                where: { email, is_active: true },
                select: loginUserSelectObj,
            });
            if (!existingUser) {
                throw new BadRequestException("User not found", 404);
            }

            console.log(password, existingUser.password);
            const passwordMatch = await IndexUtils.verifyPassword(
                password,
                existingUser.password,
            );
            if (!passwordMatch) {
                throw new BadRequestException(
                    "The password you have entered is incorrect",
                    401,
                );
            }

            const existingSession = await prisma.session.findFirst({
                where: { user_id: existingUser.id, device_name, ip_address },
                orderBy: { created_at: "desc" },
            });

            let sessionId: string;
            let newRefreshToken: string;
            let expiresAt: bigint;

            if (existingSession) {
                sessionId = existingSession.session_id;
                newRefreshToken = JWTUtils.generateRefreshToken({
                    session_id: sessionId,
                });
                expiresAt = tokenExpiry(newRefreshToken);

                await prisma.session.update({
                    where: { session_id: sessionId },
                    data: {
                        status: "active",
                        refresh_token: newRefreshToken,
                        expires_at: expiresAt,
                        updated_at: now(),
                    },
                });
            } else {
                const session = await prisma.session.create({
                    data: {
                        user_id: existingUser.id,
                        refresh_token: "pending",
                        user_agent,
                        ip_address,
                        device_name,
                        status: "active",
                        expires_at: 0n,
                        created_at: now(),
                        updated_at: now(),
                    },
                });

                sessionId = session.session_id;
                newRefreshToken = JWTUtils.generateRefreshToken({
                    session_id: sessionId,
                });
                expiresAt = tokenExpiry(newRefreshToken);

                await prisma.session.update({
                    where: { session_id: sessionId },
                    data: {
                        refresh_token: newRefreshToken,
                        expires_at: expiresAt,
                    },
                });
            }

            const newAccessToken = JWTUtils.generateAccessToken({
                id: existingUser.id,
                role: existingUser.role,
                session_id: sessionId,
            });

            return {
                user: existingUser,
                accessToken: newAccessToken,
                refreshToken: newRefreshToken,
            };
        } catch (error) {
            console.log(error, "ERROR");
            throw error;
        }
    }

    static async logOutUser(refresh_token: string) {
        const decodedSession = JWTUtils.verifyRefreshToken(
            refresh_token,
        ) as DecodedRefreshToken;

        const isSessionExist = await prisma.session.findUnique({
            where: { session_id: decodedSession.session_id },
        });
        if (!isSessionExist) {
            throw new BadRequestException("Invalid Session", 401);
        }

        return prisma.session.update({
            where: { session_id: decodedSession.session_id },
            data: { status: "inactive" },
        });
    }

    static async generateNewToken({
        refresh_token,
        ip_address,
        user_agent,
    }: IGenerateSession) {
        try {
            const decodedSession = JWTUtils.verifyRefreshToken(
                refresh_token,
            ) as DecodedRefreshToken;

            if (!decodedSession.session_id) {
                throw new BadRequestException("Invalid token payload", 401);
            }

            const existingSession = await prisma.session.findUnique({
                where: { session_id: decodedSession.session_id },
                include: { user: true },
            });
            if (!existingSession) {
                throw new BadRequestException("Session not found", 404);
            }
            if (existingSession.refresh_token !== refresh_token) {
                throw new BadRequestException("Invalid refresh token", 401);
            }

            const newRefreshToken = JWTUtils.generateRefreshToken({
                session_id: existingSession.session_id,
            });
            const expiresAt = tokenExpiry(newRefreshToken);

            await prisma.session.update({
                where: { session_id: existingSession.session_id },
                data: {
                    refresh_token: newRefreshToken,
                    ip_address,
                    user_agent,
                    status: "active",
                    updated_at: now(),
                    expires_at: expiresAt,
                },
            });

            const newAccessToken = JWTUtils.generateAccessToken({
                id: existingSession.user.id,
                role: existingSession.user.role,
                session_id: existingSession.session_id,
            });
            return { newAccessToken, newRefreshToken };
        } catch (error: any) {
            if (error?.name === "TokenExpiredError") {
                await prisma.session
                    .delete({
                        where: { session_id: (error as any).session_id },
                    })
                    .catch(() => {});
                throw new BadRequestException(
                    "Session Expired",
                    401,
                    "refresh_token_expired",
                );
            }
            const message =
                error instanceof Error
                    ? error.message
                    : "Token verification failed";
            throw new BadRequestException(message, 401);
        }
    }
}
