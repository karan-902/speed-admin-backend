import { prisma } from "../../../lib/prisma";
import BadRequestException from "../../execption/BadRequestException";
import { now } from "../../utils/index.utils";
import { archiveProductSelectObj, productSelectObj } from "./product.constants";
import type {
    ICreateProduct,
    ICreateProductResponseData,
    IGetProducts,
    IProductDetailResponseData,
    IProductResponseData,
    IUpdateProduct,
    IUpdateProductResponseData,
} from "./product.types";

export default class ProductService {
    static async createProduct({
        category_id,
        name,
        description,
        price,
        thumbnail_id,
        thumbnail_url,
        stock,
        images,
    }: ICreateProduct): Promise<ICreateProductResponseData> {
        try {
            const isCategoryExist = await prisma.category.findUnique({
                where: { id: category_id },
            });
            if (!isCategoryExist) {
                throw new BadRequestException("category not found", 404);
            }

            const isProductExist = await prisma.product.findFirst({
                where: { name },
            });
            if (isProductExist) {
                throw new BadRequestException(
                    `${isProductExist.name} already exist`,
                    409,
                );
            }

            return prisma.product.create({
                data: {
                    category_id,
                    name,
                    description,
                    thumbnail: {
                        create: { public_id: thumbnail_id, url: thumbnail_url },
                    },
                    stock,
                    price,
                    images: {
                        create: images.map((img) => ({
                            public_id: img.public_id,
                            url: img.url,
                        })),
                    },
                    created_at: now(),
                    updated_at: now(),
                },
                select: productSelectObj,
            });
        } catch (error) {
            console.error(error);
            throw error;
        }
    }

    static async archiveProduct(
        id: string,
        visibility: boolean,
    ): Promise<IProductDetailResponseData> {
        try {
            return prisma.product.update({
                where: { id },
                data: { visibility, spotlight: false },
                select: archiveProductSelectObj,
            });
        } catch (error) {
            console.error(error);
            throw error;
        }
    }

    static async deleteProduct(id: string) {
        try {
            const isProductExist = await prisma.product.findFirst({
                where: { id },
            });
            if (!isProductExist) {
                throw new BadRequestException("Product not found", 404);
            }
            return prisma.product.deleteMany({ where: { id } });
        } catch (error) {
            console.error(error);
            throw error;
        }
    }

    static async getProducts({
        status,
        ending_before,
        limit,
    }: IGetProducts): Promise<IProductResponseData[]> {
        try {
            const visibilityFilter =
                status === "archive"
                    ? { visibility: false }
                    : { visibility: true };
            const cursorFilter = ending_before
                ? { created_at: { lt: ending_before } }
                : {};

            return prisma.product.findMany({
                where: { ...visibilityFilter, ...cursorFilter },
                take: limit + 1,
                orderBy: { created_at: "desc" },
                select: productSelectObj,
            });
        } catch (error) {
            console.error(error);
            throw error;
        }
    }

    static async spotlightProduct(
        id: string,
        spotlight: boolean,
    ): Promise<IProductDetailResponseData> {
        try {
            return prisma.product.update({
                where: { id },
                data: { spotlight },
                select: archiveProductSelectObj,
            });
        } catch (error) {
            console.error(error);
            throw error;
        }
    }

    static async getProductById(
        id: string,
    ): Promise<IProductDetailResponseData> {
        try {
            const product = await prisma.product.findUnique({
                where: { id },
                include: {
                    thumbnail: true,
                    images: true,
                    category: { select: { name: true } },
                },
            });
            if (!product) {
                throw new BadRequestException(
                    "No product found with this id",
                    404,
                );
            }
            return product as unknown as IProductDetailResponseData;
        } catch (error) {
            console.error(error);
            throw error;
        }
    }

    static async updateProduct({
        category_id,
        id,
        name,
        description,
        price,
        stock,
        thumbnail_id,
        thumbnail_url,
        images,
    }: IUpdateProduct): Promise<IUpdateProductResponseData> {
        try {
            return prisma.product.update({
                where: { id },
                data: {
                    ...(category_id && {
                        category: { connect: { id: category_id } },
                    }),
                    ...(name && { name }),
                    ...(price && { price }),
                    ...(stock && { stock }),
                    ...(description && { description }),
                    ...(thumbnail_id &&
                        thumbnail_url && {
                            thumbnail: {
                                upsert: {
                                    update: {
                                        public_id: thumbnail_id,
                                        url: thumbnail_url,
                                    },
                                    create: {
                                        public_id: thumbnail_id,
                                        url: thumbnail_url,
                                    },
                                },
                            },
                        }),
                    updated_at: now(),
                    ...(images && {
                        images: {
                            deleteMany: {},
                            create: images.map((img) => ({
                                public_id: img.public_id,
                                url: img.url,
                            })),
                        },
                    }),
                },
                include: {
                    images: { select: { public_id: true, url: true } },
                    thumbnail: { select: { public_id: true, url: true } },
                    category: { select: { id: true, name: true } },
                },
            });
        } catch (error) {
            console.error(error);
            throw error;
        }
    }
}
