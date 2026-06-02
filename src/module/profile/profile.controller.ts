import type { Request, Response, NextFunction } from "express";
import ProfileService from "./profile.services";
import ProfileUtilities from "./profile.utilities";
import { TUpdateProfile } from "./profile.types";

export default class ProfileController {
    static async get(
        req: Request<{}, {}, {}, { id: string }>,
        res: Response,
        next: NextFunction,
    ) {
        try {
            const user = await ProfileService.getProfile(req.query.id);
            if (user) {
                const hydratedBody = ProfileUtilities.buildProfileReponse(user);
                return res.status(200).json(hydratedBody);
            }
        } catch (error) {
            next(error);
        }
    }

    static async update(
        req: Request<{}, {}, Omit<TUpdateProfile, "id">, { id: string }>,
        res: Response,
        next: NextFunction,
    ) {
        try {
            const { first_name, last_name, phone } = req.body;
            const id = req.query.id;

            if (!phone && !first_name && !last_name) {
                return res.status(400).json({ message: "No update requests found" });
            }

            const updateObj = {
                id,
                firstName: first_name && first_name,
                lastName: last_name && last_name,
                phoneNumber: phone ? BigInt(phone) : undefined,
            };

            const updatedProfile = await ProfileService.updateProfile(updateObj);
            if (updatedProfile) {
                const hydratedBody = ProfileUtilities.buildProfileReponse(updatedProfile);
                return res.status(200).json({
                    message: "Your profile has been updated",
                    data: hydratedBody,
                });
            }
        } catch (error) {
            next(error);
        }
    }
}
