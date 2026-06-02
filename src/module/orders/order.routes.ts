import { Router } from "express";
import OrderController from "./orders.controllers";
import OrderValidators from "./order.validators";
import IndexMiddleware from "../../middlewares/index.middleware";
import { Role } from "../../../generated/prisma/enums";

export default class OrderRouter {
    public router: Router;
    constructor() {
        this.router = Router();
        this.configureRoutes();
    }
    private configureRoutes() {
        this.router.get(
            "/orders",
            IndexMiddleware.authorize(Role.ADMIN),
            OrderController.getAll,
        );
        this.router.get(
            "/orders/:id",
            IndexMiddleware.authorize(Role.ADMIN),
            OrderController.getById,
        );
        this.router.patch(
            "/orders/:id/status",
            IndexMiddleware.authorize(Role.ADMIN),
            OrderValidators.updateStatusValidator(),
            IndexMiddleware.handleValidationErrors,
            OrderController.updateStatus,
        );
    }
}
