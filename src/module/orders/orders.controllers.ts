import type { Request, Response, NextFunction } from "express";
import OrderService from "./order.services";
import OrderUtilities from "./order.utilities";
import IndexUtils, { parseBigInt } from "../../utils/index.utils";
import { TGetOrders } from "./order.types";
import { ORDER_STATUSES, ORDER_PAYMENT_STATUSES } from "./order.constants";
import BadRequestException from "../../execption/BadRequestException";
import { OrderStatus } from "../../../generated/prisma/enums";

export default class OrderController {
    static async getAll(
        req: Request<{}, {}, {}, TGetOrders>,
        res: Response,
        next: NextFunction,
    ) {
        try {
            const { status, payment_status, limit, ending_before } = req.query;

            if (status && !ORDER_STATUSES.includes(status)) {
                throw new BadRequestException(
                    `Invalid status. Must be one of: ${ORDER_STATUSES.join(", ")}`,
                    400,
                );
            }
            if (payment_status && !ORDER_PAYMENT_STATUSES.includes(payment_status)) {
                throw new BadRequestException(
                    `Invalid payment_status. Must be one of: ${ORDER_PAYMENT_STATUSES.join(", ")}`,
                    400,
                );
            }

            const orders = await OrderService.getOrders({
                status,
                payment_status,
                limit: limit ? Number(limit) : 12,
                ending_before: parseBigInt(ending_before),
            });

            const hydratedBody = IndexUtils.preparePaginatedResponse({
                data: orders,
                limit: limit ? Number(limit) : 12,
                mapper: OrderUtilities.buildOrderResponse,
            });
            return res.status(200).json(hydratedBody);
        } catch (error) {
            next(error);
        }
    }

    static async getById(
        req: Request<{ id: string }, {}, {}, {}>,
        res: Response,
        next: NextFunction,
    ) {
        try {
            const order = await OrderService.getOrderById(req.params.id);
            return res.status(200).json(OrderUtilities.buildOrderDetailResponse(order));
        } catch (error) {
            next(error);
        }
    }

    static async updateStatus(
        req: Request<{ id: string }, {}, {}, { status: string }>,
        res: Response,
        next: NextFunction,
    ) {
        try {
            const order = await OrderService.updateOrderStatus(
                req.params.id,
                req.query.status as OrderStatus,
            );
            return res.status(200).json(OrderUtilities.buildOrderResponse(order));
        } catch (error) {
            next(error);
        }
    }
}
