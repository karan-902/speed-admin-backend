import { JwtPayload as DefaultJwtPayload } from "jsonwebtoken";
export interface TAddress {
    full_name: string;
    phone: bigint;
    address_line: string;
    city: string;
    state: string;
    pincode: number;
    country: string;
}

export interface IRegister {
    first_name: string;
    last_name: string;
    email: string;
    password: string;
    phone: number;
}
export type IRegisterRepsponseData = {
    id: string;
    first_name: string;
    last_name: string;
    email: string;
    phone: bigint | null;
    created_at: bigint;
};
export type IRegisterRepspone = {
    id: string;
    first_name: string;
    last_name: string;
    email: string;
    phone: number | null;
    created_at: number;
};

export type IUserLoginReposneData = {
    id: string;
    first_name: string;
    last_name: string;
    email: string;
    password: string;
    role: "ADMIN" | "USER";
    is_active: boolean;
    created_at: bigint;
};
export type ILoginResponseData = {
    user: IUserLoginReposneData;
    accessToken: string;
    refreshToken: string;
};
export type ILoginResponse = {
    id: string;
    first_name: string;
    last_name: string;
    email: string;
    is_active: boolean;
    role: "ADMIN" | "USER";
    created_at: number;
    access_token: string;
    refresh_token: string;
};
export interface TLogin {
    email: string;
    password: string;
    device_name?: string | null;
}
export interface ILogin {
    email: string;
    password: string;
    user_agent?: string | null;
    ip_address?: string | null;
    device_name?: string | null;
}
export interface SessionData {
    session_id: string;
    user_id: string;
    refresh_token: string;
    user_agent?: string | null;
    ip_address?: string | null;
    device_name?: string | null;
    token_version: number;
    is_revoked: boolean;
    created_at: number;
    expires_at: number;
    updated_at: number;
}
export interface AccessTokenPayload {
    id: string;
    session_id: string;
    role: "USER" | "ADMIN";
}
export interface RefreshTokenPayload {
    session_id: string;
}

export interface DecodedAccessToken
    extends DefaultJwtPayload, AccessTokenPayload {}
export interface DecodedRefreshToken
    extends DefaultJwtPayload, RefreshTokenPayload {}

export interface IGenerateSession {
    refresh_token: string;
    ip_address?: string;
    user_agent?: string | null;
}
