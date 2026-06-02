import { Router } from "express";
import AuthController from "./auth.controllers";
import AuthValidators from "./auth.validator";
import IndexMiddleware from "../../middlewares/index.middleware";

export default class AuthRouter {
    public router: Router;
    constructor() {
        this.router = Router();
        this.configureRoutes();
    }
    private configureRoutes() {
        this.router.post(
            "/register",
            AuthValidators.registerValidator(),
            IndexMiddleware.handleValidationErrors,
            AuthController.register,
        );
        this.router.post(
            "/login",
            AuthValidators.loginValidator(),
            IndexMiddleware.handleValidationErrors,
            AuthController.login,
        );
        this.router.post("/logout", AuthController.logout);
        this.router.post("/generate-token", AuthController.generateToken);
    }
}
