import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import type { Application } from "express";
import fileUpload from "express-fileupload";
import IndexMiddleware from "../middlewares/index.middleware";
import AuthRouter from "../module/auth/auth.routes";
import CategoryRouter from "../module/category/category.routes";
import ProductRouter from "../module/product/product.routes";
import ProfileRouter from "../module/profile/profile.routes";
import OrderRouter from "../module/orders/order.routes";
import UserRouter from "../module/users/users.routes";

export default class App {
    public app: Application;
    constructor() {
        this.app = express();
        this.initalizeMiddlewares();
    }
    public initalizeMiddlewares() {
        this.app.use(
            cors({
                origin: ["http://localhost:5173", "http://localhost:5174"],
            }),
        );
        this.app.use(express.json());
        this.app.use(express.urlencoded({ extended: true }));
        this.app.use(cookieParser());
        this.app.use(
            fileUpload({ useTempFiles: true, tempFileDir: "/public/temp" }),
        );
        this.app.use(IndexMiddleware.validateRequest);
        this.app.use("/", new AuthRouter().router);
        this.app.use(IndexMiddleware.authenticate);
        this.app.use("/", new CategoryRouter().router);
        this.app.use("/", new ProductRouter().router);
        this.app.use("/", new ProfileRouter().router);
        this.app.use("/", new OrderRouter().router);
        this.app.use("/", new UserRouter().router);
        this.app.use(IndexMiddleware.errorHandler);
    }
    public listen(port: number) {
        this.app.listen(port, () => {
            console.log(`server is running on ${port}`);
        });
    }
}
