export const ORDER_STATUSES = ["PENDING", "CONFIRMED", "SHIPPED", "DELIVERED", "CANCELLED"];
export const ORDER_PAYMENT_STATUSES = ["PENDING", "SUCCESS", "FAILED"];

export const orderListSelectObj = {
    id: true,
    user_id: true,
    total_amount: true,
    status: true,
    payment_status: true,
    payment_method: true,
    created_at: true,
    updated_at: true,
    user: {
        select: { first_name: true, last_name: true, email: true },
    },
};

export const orderDetailSelectObj = {
    id: true,
    user_id: true,
    total_amount: true,
    status: true,
    payment_status: true,
    payment_method: true,
    paid_at: true,
    created_at: true,
    updated_at: true,
    user: {
        select: { first_name: true, last_name: true, email: true },
    },
    address: {
        select: {
            full_name: true,
            phone: true,
            address_line: true,
            city: true,
            state: true,
            pincode: true,
            country: true,
        },
    },
    items: {
        select: {
            id: true,
            product_id: true,
            quantity: true,
            price: true,
            created_at: true,
            product: { select: { name: true } },
        },
    },
};
