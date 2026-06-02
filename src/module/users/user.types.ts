export type IUserListData = {
    id: string;
    email: string;
    first_name: string;
    last_name: string;
    phone: bigint | null;
    role: string;
    is_active: boolean;
    created_at: bigint;
    updated_at: bigint;
};

export type IUserDetailData = IUserListData & {
    avatar: string | null;
    _count: { orders: number };
};

export type IUserResponse = Omit<IUserListData, "created_at" | "updated_at" | "phone"> & {
    phone: number | null;
    created_at: number;
    updated_at: number;
};

export type IUserDetailResponse = Omit<IUserDetailData, "created_at" | "updated_at" | "phone" | "_count"> & {
    phone: number | null;
    total_orders: number;
    created_at: number;
    updated_at: number;
};

export type TGetUsers = {
    limit?: string;
    ending_before?: string;
    role?: string;
};
