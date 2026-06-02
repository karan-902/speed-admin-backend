import {
    ILoginResponse,
    ILoginResponseData,
    IRegisterRepspone,
    IRegisterRepsponseData,
} from "./auth.types";

export default class AuthUtilities {
    static buildRegisterResponse(
        user: IRegisterRepsponseData,
    ): IRegisterRepspone {
        const { phone, created_at, ...rest } = user;
        return {
            ...rest,
            created_at: Number(created_at),
            phone: Number(phone),
        };
    }
    static buildLoginResponse(data: ILoginResponseData): ILoginResponse {
        const { created_at, password, ...user } = data.user;
        const { accessToken, refreshToken } = data;
        return {
            id: user.id,
            email: user.email,
            first_name: user.first_name,
            last_name: user.last_name,
            is_active: user.is_active,
            role: user.role,
            created_at: Number(created_at),
            access_token: accessToken,
            refresh_token: refreshToken,
        };
    }
}
