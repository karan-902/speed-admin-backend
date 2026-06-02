import type { Request, Response, NextFunction } from "express";
import ProductService from "./product.services";
import BadRequestException from "../../execption/BadRequestException";
import { PRODUCT_STATUS } from "../../config/constants";
import IndexUtils, { parseBigInt } from "../../utils/index.utils";
import ProductUtilities from "./product.utilities";
import { ICreateProduct, IGetProducts } from "./product.types";
import { time } from "node:console";

export default class ProductController {
    static async create(
        req: Request<{}, {}, ICreateProduct, {}>,
        res: Response,
        next: NextFunction,
    ) {
        try {
            const product = await ProductService.createProduct(req.body);
            return res.status(201).json(product);
        } catch (error) {
            next(error);
        }
    }

    static async get(
        req: Request<{}, {}, {}, IGetProducts>,
        res: Response,
        next: NextFunction,
    ) {
        try {
            const { limit, status, ending_before } = req.query;

            const payloadObj = {
                status,
                ending_before: parseBigInt(ending_before as unknown as string),
                limit: limit ? Number(limit) : 12,
            };
            const products = await ProductService.getProducts(payloadObj);
            const hydratedBody = IndexUtils.preparePaginatedResponse({
                data: products,
                limit: payloadObj.limit,
                mapper: ProductUtilities.buildProductResponse,
            });
            setTimeout(() => {
                return res.status(200).json(hydratedBody);
            }, 3000);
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
            const product = await ProductService.getProductById(req.params.id);
            const hydratedBody =
                ProductUtilities.buildProductDetailResponse(product);
            return res.status(200).json(hydratedBody);
        } catch (error) {
            next(error);
        }
    }

    static async archive(
        req: Request<{ id: string }, {}, {}, { archive: string }>,
        res: Response,
        next: NextFunction,
    ) {
        try {
            const archive = req.query.archive === "true";
            const product = await ProductService.archiveProduct(
                req.params.id,
                archive,
            );
            return res.status(200).json(product);
        } catch (error) {
            next(error);
        }
    }

    static async update(
        req: Request<{ id: string }, {}, Partial<ICreateProduct>, {}>,
        res: Response,
        next: NextFunction,
    ) {
        try {
            const product = await ProductService.updateProduct({
                ...req.body,
                id: req.params.id,
            });
            return res.status(200).json(product);
        } catch (error) {
            next(error);
        }
    }

    static async delete(
        req: Request<{ id: string }, {}, {}, {}>,
        res: Response,
        next: NextFunction,
    ) {
        try {
            const deletedProduct = await ProductService.deleteProduct(
                req.params.id,
            );
            return res.status(200).json(deletedProduct);
        } catch (error) {
            next(error);
        }
    }

    static async spotlight(
        req: Request<{ id: string }, {}, {}, { spotlight: string }>,
        res: Response,
        next: NextFunction,
    ) {
        try {
            const spotlight = req.query.spotlight === "true";
            const product = await ProductService.spotlightProduct(
                req.params.id,
                spotlight,
            );
            return res.status(200).json(product);
        } catch (error) {
            next(error);
        }
    }
}
