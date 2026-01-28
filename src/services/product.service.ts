import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

interface CreateProductInput {
  name: string;
  price: number;
  description?: string;
  tenantId: string; 
}

export const createProduct = async (input: CreateProductInput) => {
  return await prisma.product.create({
    data: {
      name: input.name,
      price: input.price,
      description: input.description,
      tenantId: input.tenantId, 
    },
  });
};

export const getProducts = async (tenantId: string) => {
  return await prisma.product.findMany({
    where: {
      tenantId: tenantId, 
    },
    orderBy: {
      createdAt: 'desc',
    },
  });
};

export const deleteProduct = async (productId: string, tenantId: string) => {
  
  const result = await prisma.product.deleteMany({
    where: {
      id: productId,
      tenantId: tenantId, 
    },
  });

  return result.count > 0; 
};