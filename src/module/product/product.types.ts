export type Image = {
    public_id: string;
    url: string;
};
export type ICreateProduct = {
    category_id: string;
    name: string;
    description: string;
    price: number;
    thumbnail_id: string;
    thumbnail_url: string;
    stock: number;
    images: Image[];
};
export type IUpdateProduct = Partial<ICreateProduct> & { id: string };
export type IUpdateProductResponseData = {
    category: {
        id: string;
        name: string;
    };
    id: string;
    name: string;
    created_at: bigint;
    updated_at: bigint;
    description: string | null;
    price: number;
    stock: number;
    spotlight: boolean | null;
    images: Image[];
    thumbnail: Image | null;
};
export type ICreateProductResponseData = {
    id: string;
    name: string;
    created_at: bigint;
    updated_at: bigint;
    visibility: boolean | null;
    description: string | null;
    price: number;
    stock: number;
    category_id: string;
    spotlight: boolean | null;
};

export type IProductDetailResponseData = {
    category: {
        id: string;
        name: string;
    };
    id: string;
    name: string;
    created_at: bigint;
    updated_at: bigint;
    description: string | null;
    price: number;
    stock: number;
    spotlight: boolean | null;
    images: {
        url: string;
        public_id: string;
    }[];
    thumbnail: {
        url: string;
        public_id: string;
    } | null;
    visibility: boolean | null;
};

export type IProductResponseData = {
    id: string;
    name: string;
    created_at: bigint;
    updated_at: bigint;
    visibility: boolean | null;
    description: string | null;
    price: number;
    stock: number;
    category_id: string;
    spotlight: boolean | null;
};

export type IProductsGetReponse = {
    has_more: boolean;
    object: string | null;
    data: Array<IProductResponseData>;
    page_id: number | null;
};

export type IGetProducts = {
    status: "available" | "archive";
    limit: number;
    ending_before?: bigint;
};

export type TProductsResponse = Omit<
    IProductResponseData,
    "created_at" | "updated_at"
> & {
    created_at: number;
    updated_at: number;
};

export type TProductDetailsResponse = Omit<
    IProductDetailResponseData,
    "category" | "created_at" | "updated_at" | "thumbnail"
> & {
    category_id: string;
    category_name: string;
    thumbnail_id: string | null;
    thumbnail_url: string | null;
    created_at: number;
    updated_at: number;
};
