export const productSelectObj = {
    id: true,
    name: true,
    description: true,
    price: true,
    stock: true,
    category_id: true,
    created_at: true,
    updated_at: true,
    spotlight: true,
    visibility: true,
};

export const archiveProductSelectObj = {
    id: true,
    name: true,
    description: true,
    price: true,
    stock: true,
    visibility: true,
    spotlight: true,
    created_at: true,
    updated_at: true,
    thumbnail: {
        select: {
            public_id: true,
            url: true,
        },
    },
    category: {
        select: {
            id: true,
            name: true,
        },
    },
    images: {
        select: {
            public_id: true,
            url: true,
        },
    },
};
