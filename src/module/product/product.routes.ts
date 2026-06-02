import { Router } from "express";
import ProductController from "./product.controllers";
import IndexMiddleware from "../../middlewares/index.middleware";
import { Role } from "../../../generated/prisma/enums";
import ProductValidators from "./product.validators";
import { DeleteUtils } from "../../utils/index.utils";

export default class ProductRouter {
    public router: Router;
    constructor() {
        this.router = Router();
        this.configureRoutes();
    }
    configureRoutes() {
        this.router.post(
            "/products",
            IndexMiddleware.authorize(Role.ADMIN),
            ProductValidators.createValidator(),
            IndexMiddleware.handleValidationErrors,
            ProductController.create,
        );
        this.router.get("/products", ProductController.get);
        // specific routes before /:id to avoid conflict
        this.router.delete(
            "/products/images",
            IndexMiddleware.authorize(Role.ADMIN),
            ProductValidators.publicIdValidator(),
            IndexMiddleware.handleValidationErrors,
            DeleteUtils.deleteImage,
        );
        this.router.get("/products/:id", ProductController.getById);
        this.router.patch(
            "/products/:id",
            IndexMiddleware.authorize(Role.ADMIN),
            ProductValidators.updateValidator(),
            IndexMiddleware.handleValidationErrors,
            ProductController.update,
        );
        this.router.delete(
            "/products/:id",
            IndexMiddleware.authorize(Role.ADMIN),
            ProductController.delete,
        );
        this.router.patch(
            "/products/:id/archive",
            IndexMiddleware.authorize(Role.ADMIN),
            ProductValidators.archiveValidator(),
            IndexMiddleware.handleValidationErrors,
            ProductController.archive,
        );
        this.router.patch(
            "/products/:id/spotlight",
            IndexMiddleware.authorize(Role.ADMIN),
            ProductValidators.spotlightValidator(),
            IndexMiddleware.handleValidationErrors,
            ProductController.spotlight,
        );
    }
}
