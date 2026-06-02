import { IOrderData, IOrderDetailResponse, IOrderListData, IOrderResponse } from "./order.types";

export default class OrderUtilities {
    static buildOrderResponse(data: IOrderListData): IOrderResponse {
        const { created_at, updated_at, ...rest } = data;
        return {
            ...rest,
            created_at: Number(created_at),
            updated_at: Number(updated_at),
        };
    }

    static buildOrderDetailResponse(data: IOrderData): IOrderDetailResponse {
        const { created_at, updated_at, paid_at, items, address, ...rest } = data;
        return {
            ...rest,
            created_at: Number(created_at),
            updated_at: Number(updated_at),
            paid_at: paid_at ? Number(paid_at) : null,
            address: { ...address, phone: Number(address.phone) },
            items: items.map((item) => ({
                id: item.id,
                product_id: item.product_id,
                product_name: item.product.name,
                quantity: item.quantity,
                price: item.price,
            })),
        };
    }
}
