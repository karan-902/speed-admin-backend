import { prisma } from "../../../lib/prisma";
import BadRequestException from "../../execption/BadRequestException";
import IndexUtils, { now } from "../../utils/index.utils";
import {
    IFetchCategory,
    ICategoryDetailsResponseData,
    ICategoryResponseData,
    IUpdateCategory,
} from "./category.types";
import CategoryUtilities from "./category.utilities";

export default class CategoryService {
    static async createCategory(name: string): Promise<ICategoryResponseData> {
        try {
            const categoryName = name.charAt(0).toUpperCase() + name.slice(1);
            const isCategoryExist = await prisma.category.findFirst({
                where: { name: categoryName },
            });
            if (isCategoryExist) {
                throw new BadRequestException(
                    `${isCategoryExist.name} already exist`,
                    409,
                );
            }
            return prisma.category.create({
                data: {
                    name: categoryName,
                    created_at: now(),
                    updated_at: now(),
                },
            });
        } catch (error) {
            console.error(error);
            throw error;
        }
    }

    static async getCategory({
        status,
        limit,
        ending_before,
    }: IFetchCategory): Promise<ICategoryResponseData[]> {
        try {
            const visibilityFilter =
                status === "archive"
                    ? { visibility: false }
                    : status === "available"
                      ? { visibility: true }
                      : {};

            const cursorFilter = ending_before
                ? { created_at: { lt: ending_before } }
                : {};

            return prisma.category.findMany({
                where: { ...visibilityFilter, ...cursorFilter },
                take: limit + 1,
                include: { products: false },
                orderBy: { created_at: "desc" },
            });
        } catch (error) {
            console.error(error);
            throw error;
        }
    }

    static async updateCategory({ id, name }: IUpdateCategory) {
        try {
            const findCategory = await prisma.category.findUnique({
                where: { id },
            });
            if (!findCategory) {
                throw new BadRequestException("category not found", 404);
            }
            return prisma.category.update({ where: { id }, data: { name } });
        } catch (error) {
            console.error(error);
            throw error;
        }
    }

    static async getDetails({
        id,
        limit,
        ending_before,
    }: {
        id: string;
        limit: number;
        ending_before?: bigint;
    }): Promise<ICategoryDetailsResponseData> {
        try {
            const cursorFilter = ending_before
                ? { created_at: { lt: ending_before } }
                : {};

            const category = await prisma.category.findUnique({
                where: { id },
                include: {
                    products: {
                        take: limit + 1,
                        where: cursorFilter,
                        select: {
                            id: true,
                            name: true,
                            description: true,
                            thumbnail: true,
                            price: true,
                            stock: true,
                            spotlight: true,
                            created_at: true,
                            updated_at: true,
                        },
                        orderBy: { created_at: "desc" },
                    },
                },
            });
            if (!category) {
                throw new BadRequestException("Category not found", 404);
            }

            const [
                total_products,
                average_price,
                total_stock,
                active_products,
                spotlighted_products,
            ] = await prisma.$transaction([
                prisma.product.count({ where: { category_id: category.id } }),
                prisma.product.aggregate({
                    _avg: { price: true },
                    where: { category_id: category.id },
                }),
                prisma.product.aggregate({
                    _sum: { stock: true },
                    where: { category_id: category.id },
                }),
                prisma.product.count({
                    where: { category_id: category.id, visibility: true },
                }),
                prisma.product.count({
                    where: { category_id: category.id, spotlight: true },
                }),
            ]);

            return {
                id: category.id,
                name: category.name,
                details_products: IndexUtils.preparePaginatedResponse({
                    data: category.products,
                    limit,
                    mapper: CategoryUtilities.buildCategoryProductResponse,
                }),
                total_products,
                active_products,
                spotlighted_products,
                total_stock: total_stock._sum.stock,
                average_price: average_price._avg.price,
            };
        } catch (error) {
            console.error(error);
            throw error;
        }
    }
    static async removeCategory({
        id,
    }: {
        id: string;
    }): Promise<null | undefined> {
        try {
            const deleted = await prisma.product.deleteMany({
                where: { id },
            });
            const deleteProducts = await prisma.product.deleteMany({
                where: { category_id: id },
            });
            return null;
        } catch (error) {
            throw error;
        }
    }
}
