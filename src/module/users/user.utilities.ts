import { IUserDetailData, IUserDetailResponse, IUserListData, IUserResponse } from "./user.types";

export default class UserUtilities {
    static buildUserResponse(data: IUserListData): IUserResponse {
        const { created_at, updated_at, phone, ...rest } = data;
        return {
            ...rest,
            phone: phone ? Number(phone) : null,
            created_at: Number(created_at),
            updated_at: Number(updated_at),
        };
    }

    static buildUserDetailResponse(data: IUserDetailData): IUserDetailResponse {
        const { created_at, updated_at, phone, _count, ...rest } = data;
        return {
            ...rest,
            phone: phone ? Number(phone) : null,
            total_orders: _count.orders,
            created_at: Number(created_at),
            updated_at: Number(updated_at),
        };
    }
}
