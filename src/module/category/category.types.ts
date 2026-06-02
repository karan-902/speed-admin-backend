export type ICategoryResponseData = {
    id: string;
    name: string;
    created_at: bigint;
    updated_at: bigint;
    visibility: boolean | null;
};

export type ICategoryResponse = {
    id: string;
    name: string;
    created_at: number;
    updated_at: number;
    visibility: boolean | null;
};

export interface IUpdateCategory {
    id: string;
    name: string;
}

export type ICategoryProductResponseData = {
    id: string;
    name: string;
    created_at: bigint;
    updated_at: bigint;
    description: string | null;
    price: number;
    stock: number;
    spotlight: boolean | null;
    thumbnail: {
        url: string;
        public_id: string;
    } | null;
};
export type ICategoryProductResponse = {
    id: string;
    name: string;
    created_at: number;
    updated_at: number;
    description: string | null;
    price: number;
    stock: number;
    spotlight: boolean | null;
    thumbnail_id: string | null;
    thumbnail_url: string | null;
};
export type ICategoryDetailsResponseData = {
    id: string;
    name: string;
    details_products: {
        has_more: boolean;
        object: string | null;
        data: Array<ICategoryProductResponse>;
        page_id: number | null;
    };
    total_products: number;
    active_products: number;
    spotlighted_products: number;
    total_stock: number | null;
    average_price: number | null;
};

export type TFetchCategory = {
    limit: string;
    ending_before?: string;
    status: "available" | "archive";
};
export interface IFetchCategory {
    limit: number;
    status?: "available" | "archive";
    ending_before?: bigint;
}
export type TFetchCategoryDetails = {
    id: string;
    ending_before: string;
    limit: string;
};

export type TCategoryQuery = { id: string; name: string };
