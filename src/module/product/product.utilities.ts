import {
    IProductDetailResponseData,
    IProductResponseData,
    TProductDetailsResponse,
    TProductsResponse,
} from "./product.types";

export default class ProductUtilities {
    static buildProductResponse(data: IProductResponseData): TProductsResponse {
        let { created_at, updated_at, ...rest } = data;
        return {
            ...rest,
            created_at: Number(created_at),
            updated_at: Number(updated_at),
        };
    }
    static buildProductDetailResponse(
        data: IProductDetailResponseData,
    ): TProductDetailsResponse {
        let { category, thumbnail, created_at, updated_at, ...rest } = data;
        return {
            category_id: category.id,
            category_name: category.name,
            ...rest,
            created_at: Number(created_at),
            updated_at: Number(updated_at),
            thumbnail_id:
                thumbnail && thumbnail.public_id
                    ? String(thumbnail.public_id)
                    : null,
            thumbnail_url:
                thumbnail && thumbnail.url ? String(thumbnail.url) : null,
        };
    }
}
