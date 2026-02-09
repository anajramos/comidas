import prisma from '../utils/prismaClient.js';

export const findAll = async (filters = {}) => {
    const { name, description, price, category } = filters;

    const where = {};

    if (name) {
        where.name = {
            contains: name,
            mode: 'insensitive',
        };
    }

    if (description) {
        where.description = {
            contains: description,
            mode: 'insensitive',
        };
    }

    if (price !== undefined) {
        where.price = price;
    }

    if (category) {
        where.category = category;
    }

    return await prisma.comida.findMany({
        where,
        orderBy: {
            createAt: 'desc',
        },
    });
};

