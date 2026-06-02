import BadRequestException from "../../execption/BadRequestException";
import IndexUtils from "../../utils/index.utils";
import AuthService from "./auth.services";
import type { IRegister, TLogin } from "./auth.types";
import type { Request, Response, NextFunction } from "express";
import AuthUtilities from "./auth.utilities";

export default class AuthController {
    static async register(
        req: Request<{}, {}, IRegister, {}>,
        res: Response,
        next: NextFunction,
    ) {
        try {
            const { password, ...userData } = req.body;
            const securePassword = await IndexUtils.securePasswod(password);

            const user = await AuthService.registerUser({
                ...userData,
                password: securePassword,
            });
            if (user) {
                const hydratedBody = AuthUtilities.buildRegisterResponse(user);
                return res.status(201).json(hydratedBody);
            }
        } catch (error) {
            next(error);
        }
    }
    static async login(
        req: Request<{}, {}, TLogin, {}>,
        res: Response,
        next: NextFunction,
    ) {
        try {
            const user_agent = req.headers["user-agent"] || null;
            const ip_address = req.ip;
            const { email, password, device_name } = req.body;
            console.log({ email, password, device_name });
            const { user, accessToken, refreshToken } =
                await AuthService.loginUser({
                    email,
                    password,
                    ip_address,
                    user_agent,
                    device_name,
                });

            if (user && accessToken && refreshToken) {
                const hydratedBody = AuthUtilities.buildLoginResponse({
                    user,
                    accessToken,
                    refreshToken,
                });
                return res.status(200).json(hydratedBody);
            }
        } catch (error) {
            next(error);
        }
    }
    static async logout(
        req: Request<{}, {}, { refresh_token: string }, {}>,
        res: Response,
        next: NextFunction,
    ) {
        try {
            const refreshToken = req.body.refresh_token;

            if (!refreshToken) {
                throw new BadRequestException("Refresh token not found", 404);
            }
            await AuthService.logOutUser(refreshToken);
            return res.status(200).json({});
        } catch (error) {
            next(error);
        }
    }
    static async generateToken(
        req: Request<{}, {}, { refresh_token: string }, {}>,
        res: Response,
        next: NextFunction,
    ) {
        try {
            const refresh_token = req.body.refresh_token;

            const user_agent = req.headers["user-agent"] || null;
            const ip_address = req.ip;

            if (!refresh_token) {
                throw new BadRequestException("Refresh token missingd", 401);
            }
            const { newAccessToken, newRefreshToken } =
                await AuthService.generateNewToken({
                    refresh_token,
                    user_agent,
                    ip_address,
                });

            return res.clearCookie("refresh_token").status(200).json({
                access_token: newAccessToken,
                refresh_token: newRefreshToken,
            });
        } catch (error) {
            next(error);
        }
    }
}
