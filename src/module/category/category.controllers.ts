import type { Request, Response, NextFunction } from "express";
import CategoryService from "./category.services";
import { CATEGORY_STATUS } from "../../config/constants";
import BadRequestException from "../../execption/BadRequestException";
import CategoryUtilities from "./category.utilities";
import IndexUtils, { parseBigInt } from "../../utils/index.utils";
import {
    IFetchCategory,
    TFetchCategory,
    TFetchCategoryDetails,
} from "./category.types";

export default class CategoryController {
    static async create(
        req: Request<{}, {}, { name: string }, {}>,
        res: Response,
        next: NextFunction,
    ) {
        try {
            const category = await CategoryService.createCategory(
                req.body.name,
            );
            return res
                .status(201)
                .json(CategoryUtilities.buildCategoryResponse(category));
        } catch (error) {
            next(error);
        }
    }

    static async fetchCategories(
        req: Request<{}, {}, {}, TFetchCategory>,
        res: Response,
        next: NextFunction,
    ) {
        try {
            const { status, limit, ending_before } = req.query;
            if (status && !CATEGORY_STATUS.includes(status)) {
                throw new BadRequestException("Invalid status", 400);
            }

            const payload: IFetchCategory = {
                status: status,
                limit: limit ? Number(limit) : 12,
                ending_before: parseBigInt(ending_before),
            };

            const categories = await CategoryService.getCategory(payload);
            const hydratedBody = IndexUtils.preparePaginatedResponse({
                data: categories,
                limit: payload.limit,
                mapper: CategoryUtilities.buildCategoryResponse,
            });
            setTimeout(() => {
                return res.status(200).json(hydratedBody);
            }, 3000);
        } catch (error) {
            next(error);
        }
    }

    static async update(
        req: Request<{ id: string }, {}, { name?: string }, {}>,
        res: Response,
        next: NextFunction,
    ) {
        try {
            const updatedCategory = await CategoryService.updateCategory({
                id: req.params.id,
                name: req.body.name ?? "",
            });
            return res
                .status(200)
                .json(CategoryUtilities.buildCategoryResponse(updatedCategory));
        } catch (error) {
            next(error);
        }
    }

    static async fetchCategoryDetails(
        req: Request<{ id: string }, {}, {}, Omit<TFetchCategoryDetails, "id">>,
        res: Response,
        next: NextFunction,
    ) {
        try {
            const { ending_before, limit } = req.query;
            const query = {
                id: req.params.id,
                limit: limit ? Number(limit) : 6,
                ending_before: parseBigInt(ending_before),
            };
            const categoryDetails = await CategoryService.getDetails(query);
            return res.status(200).json(categoryDetails);
        } catch (error) {
            next(error);
        }
    }

    static async deleteCategory(
        req: Request<{ id: string }, {}, {}, {}>,
        res: Response,
        next: NextFunction,
    ) {
        try {
            await CategoryService.removeCategory({ id: req.params.id });
            return res.status(200).json(null);
        } catch (error) {
            next(error);
        }
    }
}
