import { prisma } from "../../../lib/prisma";
import NotFoundException from "../../execption/NotFoundException";
import { Role } from "../../../generated/prisma/enums";
import { IUserDetailData, IUserListData } from "./user.types";

const userListSelect = {
    id: true,
    email: true,
    first_name: true,
    last_name: true,
    phone: true,
    role: true,
    is_active: true,
    created_at: true,
    updated_at: true,
};

export default class UserService {
    static async getUsers({
        limit,
        ending_before,
        role,
    }: {
        limit: number;
        ending_before?: bigint;
        role?: string;
    }): Promise<IUserListData[]> {
        return prisma.user.findMany({
            where: {
                ...(role && { role: role as Role }),
                ...(ending_before && { created_at: { lt: ending_before } }),
            },
            take: limit + 1,
            orderBy: { created_at: "desc" },
            select: userListSelect,
        });
    }

    static async getUserById(id: string): Promise<IUserDetailData> {
        const user = await prisma.user.findUnique({
            where: { id },
            select: {
                ...userListSelect,
                avatar: true,
                _count: { select: { orders: true } },
            },
        });
        if (!user) throw new NotFoundException("User not found");
        return user;
    }
}
