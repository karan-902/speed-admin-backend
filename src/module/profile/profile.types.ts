export type IProfileResponseData = {
    id: string;
    email: string;
    avatar: string | null;
    role: "ADMIN" | "USER";
    phone: bigint | null;
    is_active: boolean;
    first_name: string;
    last_name: string;
    created_at: bigint;
    updated_at: bigint;
};
export type IProfileResponse = {
    first_name: string;
    last_name: string;
    email: string;
    phone: number;
    is_active: boolean;
    created_at: number;
};

export type IUpdateProfile = {
    id: string;
    firstName?: string;
    lastName?: string;
    phoneNumber?: bigint;
};
export type TUpdateProfile = {
    id: string;
    first_name?: string;
    last_name?: string;
    phone?: number;
};
