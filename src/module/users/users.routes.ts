import { Router } from "express";
import UserController from "./user.controllers";
import IndexMiddleware from "../../middlewares/index.middleware";
import { Role } from "../../../generated/prisma/enums";

export default class UserRouter {
    public router: Router;
    constructor() {
        this.router = Router();
        this.configureRoutes();
    }
    private configureRoutes() {
        this.router.get(
            "/users",
            IndexMiddleware.authorize(Role.ADMIN),
            UserController.getAll,
        );
        this.router.get(
            "/users/:id",
            IndexMiddleware.authorize(Role.ADMIN),
            UserController.getById,
        );
    }
}
