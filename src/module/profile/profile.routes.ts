import { Router } from "express";
import ProfileController from "./profile.controller";
import ProfileValidators from "./profile.validators";
import IndexMiddleware from "../../middlewares/index.middleware";

export default class ProfileRouter {
    public router: Router;
    constructor() {
        this.router = Router();
        this.configureRoutes();
    }
    private configureRoutes() {
        this.router.get(
            "/profile",
            ProfileValidators.profileGetValidator(),
            IndexMiddleware.handleValidationErrors,
            ProfileController.get,
        );
        this.router.patch(
            "/profile",
            ProfileValidators.profileUpdateValidators(),
            IndexMiddleware.handleValidationErrors,
            ProfileController.update,
        );
    }
}
