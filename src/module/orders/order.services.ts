import { prisma } from "../../../lib/prisma";
import NotFoundException from "../../execption/NotFoundException";
import { now } from "../../utils/index.utils";
import { orderDetailSelectObj, orderListSelectObj } from "./order.constants";
import { IOrderData, IOrderListData } from "./order.types";
import { OrderStatus } from "../../../generated/prisma/enums";

export default class OrderService {
    static async getOrders({
        status,
        payment_status,
        limit,
        ending_before,
    }: {
        status?: string;
        payment_status?: string;
        limit: number;
        ending_before?: bigint;
    }): Promise<IOrderListData[]> {
        return prisma.order.findMany({
            where: {
                ...(status && { status: status as OrderStatus }),
                ...(payment_status && {
                    payment_status: payment_status as any,
                }),
                ...(ending_before && { created_at: { lt: ending_before } }),
            },
            take: limit + 1,
            orderBy: { created_at: "desc" },
            select: orderListSelectObj,
        });
    }

    static async getOrderById(id: string): Promise<IOrderData> {
        const order = await prisma.order.findUnique({
            where: { id },
            select: orderDetailSelectObj,
        });
        if (!order) throw new NotFoundException("Order not found");
        return order;
    }

    static async updateOrderStatus(
        id: string,
        status: OrderStatus,
    ): Promise<IOrderListData> {
        const order = await prisma.order.findUnique({ where: { id } });
        if (!order) throw new NotFoundException("Order not found");
        return prisma.order.update({
            where: { id },
            data: { status, updated_at: now() },
            select: orderListSelectObj,
        });
    }
}
