export type IOrderItemData = {
    id: string;
    product_id: string;
    quantity: number;
    price: number;
    created_at: bigint;
    product: { name: string };
};

export type IOrderData = {
    id: string;
    user_id: string;
    total_amount: number;
    status: string;
    payment_status: string;
    payment_method: string | null;
    paid_at: bigint | null;
    created_at: bigint;
    updated_at: bigint;
    user: { first_name: string; last_name: string; email: string };
    address: {
        full_name: string;
        phone: bigint;
        address_line: string;
        city: string;
        state: string;
        pincode: number;
        country: string;
    };
    items: IOrderItemData[];
};

export type IOrderListData = {
    id: string;
    user_id: string;
    total_amount: number;
    status: string;
    payment_status: string;
    payment_method: string | null;
    created_at: bigint;
    updated_at: bigint;
    user: { first_name: string; last_name: string; email: string };
};

export type IOrderResponse = Omit<IOrderListData, "created_at" | "updated_at"> & {
    created_at: number;
    updated_at: number;
};

export type IOrderItemResponse = {
    id: string;
    product_id: string;
    product_name: string;
    quantity: number;
    price: number;
};

export type IOrderDetailResponse = Omit<IOrderData, "created_at" | "updated_at" | "paid_at" | "items" | "address"> & {
    created_at: number;
    updated_at: number;
    paid_at: number | null;
    address: {
        full_name: string;
        phone: number;
        address_line: string;
        city: string;
        state: string;
        pincode: number;
        country: string;
    };
    items: IOrderItemResponse[];
};

export type TGetOrders = {
    status?: string;
    payment_status?: string;
    limit?: string;
    ending_before?: string;
};
