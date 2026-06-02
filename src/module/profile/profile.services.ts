import { promiseHooks } from "node:v8";
import { prisma } from "../../../lib/prisma";
import { IProfileResponseData, IUpdateProfile } from "./profile.types";

export default class ProfileService {
    static async getProfile(id: string): Promise<IProfileResponseData | null> {
        try {
            return await prisma.user.findUnique({
                where: { id: id },
            });
        } catch (error) {
            throw error;
        }
    }
    static async updateProfile(
        user: IUpdateProfile,
    ): Promise<IProfileResponseData | undefined> {
        try {
            const { id, firstName, lastName, phoneNumber } = user;
            let data = {};
            if (firstName && lastName && phoneNumber) {
                data = {
                    first_name: firstName,
                    last_name: lastName,
                    phone: phoneNumber,
                };
            }
            if (firstName && !phoneNumber && !lastName) {
                data = { first_name: firstName };
            }
            if (lastName && !phoneNumber && !firstName) {
                data = { last_name: lastName };
            }
            if (phoneNumber && !firstName && !lastName) {
                data = { phone: phoneNumber };
            }

            return await prisma.user.update({
                where: { id },
                data: data,
            });
        } catch (error) {
            throw error;
        }
    }
}
