import { Router } from "express";
import CategoryController from "./category.controllers";
import IndexMiddleware from "../../middlewares/index.middleware";
import { Role } from "../../../generated/prisma/enums";
import CategoryValidators from "./category.validators";

export default class CategoryRouter {
    public router: Router;
    constructor() {
        this.router = Router();
        this.configureRoutes();
    }
    private configureRoutes() {
        this.router.post(
            "/categories",
            IndexMiddleware.authorize(Role.ADMIN),
            CategoryValidators.createValidator(),
            IndexMiddleware.handleValidationErrors,
            CategoryController.create,
        );
        this.router.get("/categories", CategoryController.fetchCategories);
        this.router.get("/categories/:id", CategoryController.fetchCategoryDetails);
        this.router.patch(
            "/categories/:id",
            IndexMiddleware.authorize(Role.ADMIN),
            CategoryValidators.updateValidator(),
            IndexMiddleware.handleValidationErrors,
            CategoryController.update,
        );
        this.router.delete(
            "/categories/:id",
            IndexMiddleware.authorize(Role.ADMIN),
            CategoryController.deleteCategory,
        );
    }
}
