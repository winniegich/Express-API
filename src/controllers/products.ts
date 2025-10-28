import express, {type Request, type Response} from 'express';
// import {createProducts}  from '../controllers/products.js';
import PrismaClient from '@prisma/client';
const client = new PrismaClient.PrismaClient();

export const getProducts =  async function(req: Request, res: Response) {
  try {
    const products = await client.product.findMany({
        where: {
            isDeleted: false
        }
    });
    res.status(200).json(products);
  }catch (e) {
    res.status(500).json({ error: 'Internal Server Error' });
  }
}


export const createProducts =  async function(req: Request, res: Response) {
  try {
    const { productName, productDescription, unitsLeft } = req.body;
    const newProduct = await client.product.create({
      data: {
        productName,
        productDescription,
        unitsLeft,
      },
    });
    res.status(201).json(newProduct);
  }catch (e) {
    res.status(500).json({ error: 'Something went wrong' });
  }
}


export const getProduct =  async function(req: Request, res: Response) {
    try {
        const { id } = req.params;
        const product = await client.product.findFirst({
            where: {
                AND: [{ id: String(id) } , { isDeleted: false }]
            }
        })
        if (product) {
            res.status(200).json(product);
        }else {
            res.status(404).json({ message: 'Product not found' });
        }
    }catch (e) {
        res.status(500).json({ error: 'Something went wrong' });
    }
}


export const updateProduct =  async function(req: Request, res: Response) {
    try {
        const { id } = req.params;
        const { productName, productDescription, unitsLeft } = req.body;
        const product = await client.product.update({
            where: {
                id: String(id)
            },
            data: {
                productName : productName && productName,
                productDescription : productDescription && productDescription,
                unitsLeft : unitsLeft && unitsLeft,
            },
        });
        res.status(200).json({ message: 'Product updated successfully' });
    }catch (e) {
        res.status(500).json({ error: 'Something went wrong' });
    }
}


export const deleteProduct =  async function(req: Request, res: Response) {
    try {
        const { id } = req.params;
        const product = await client.product.update({
            where: {
                id: String(id),
            },
            data: {
                isDeleted: true,
            },
        });
        res.status(200).json({ message: 'Product deleted successfully' });
    }catch (e) {
        res.status(500).json({ error: 'Something went wrong' });
    }
}