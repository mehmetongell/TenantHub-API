import { Request, Response } from 'express';
import { createProduct, getProducts, deleteProduct } from '../services/product.service';


export const create = async (req: Request, res: Response) => {
  try {
    const { name, price, description } = req.body;
    
    const tenantId = req.user!.tenantId; 

    const product = await createProduct({
      name,
      price,
      description,
      tenantId
    });

    res.status(201).json(product);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const getAll = async (req: Request, res: Response) => {
  try {
    const tenantId = req.user!.tenantId; 
    
    const products = await getProducts(tenantId); 
    res.status(200).json(products);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const remove = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const tenantId = req.user!.tenantId;

    const isDeleted = await deleteProduct(id as string, tenantId);

    if (!isDeleted) {
      return res.status(404).json({ message: 'Product not found or access denied' });
    }

    res.status(200).json({ message: 'Product deleted successfully' });
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};