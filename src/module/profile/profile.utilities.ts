import { IProfileResponse, IProfileResponseData } from "./profile.types";

export default class ProfileUtilities {
    static buildProfileReponse(data: IProfileResponseData): IProfileResponse {
        const { avatar, updated_at, ...profile } = data;
        return {
            email: profile.email,
            first_name: profile.first_name,
            last_name: profile.last_name,
            phone: Number(profile.phone),
            is_active: profile.is_active,
            created_at: Number(profile.created_at),
        };
    }
}
