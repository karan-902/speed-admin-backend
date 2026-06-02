import type { Request, Response, NextFunction } from "express";
import UserService from "./user.services";
import UserUtilities from "./user.utilities";
import IndexUtils, { parseBigInt } from "../../utils/index.utils";
import { TGetUsers } from "./user.types";

export default class UserController {
    static async getAll(
        req: Request<{}, {}, {}, TGetUsers>,
        res: Response,
        next: NextFunction,
    ) {
        try {
            const { limit, ending_before, role } = req.query;
            const users = await UserService.getUsers({
                limit: limit ? Number(limit) : 12,
                ending_before: parseBigInt(ending_before),
                role,
            });
            const hydratedBody = IndexUtils.preparePaginatedResponse({
                data: users,
                limit: limit ? Number(limit) : 12,
                mapper: UserUtilities.buildUserResponse,
            });
            return res.status(200).json(hydratedBody);
        } catch (error) {
            next(error);
        }
    }

    static async getById(
        req: Request<{ id: string }, {}, {}, {}>,
        res: Response,
        next: NextFunction,
    ) {
        try {
            const user = await UserService.getUserById(req.params.id);
            return res.status(200).json(UserUtilities.buildUserDetailResponse(user));
        } catch (error) {
            next(error);
        }
    }
}
