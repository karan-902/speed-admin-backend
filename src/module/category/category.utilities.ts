import {
    ICategoryProductResponse,
    ICategoryProductResponseData,
    ICategoryResponse,
    ICategoryResponseData,
} from "./category.types";

export default class CategoryUtilities {
    static buildCategoryResponse(
        data: ICategoryResponseData,
    ): ICategoryResponse {
        let { created_at, updated_at, ...rest } = data;
        return {
            ...rest,
            created_at: Number(created_at),
            updated_at: Number(updated_at),
        };
    }
    static buildCategoryProductResponse(
        data: ICategoryProductResponseData,
    ): ICategoryProductResponse {
        let { created_at, updated_at, thumbnail, ...rest } = data;

        return {
            ...rest,
            thumbnail_id: thumbnail && thumbnail.public_id,
            thumbnail_url: thumbnail && thumbnail.url,
            created_at: Number(created_at),
            updated_at: Number(updated_at),
        };
    }
}
