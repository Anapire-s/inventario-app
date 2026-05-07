import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { z } from "zod";

const prisma = new PrismaClient();

const productSchema = z.object({
  name: z.string().min(1),
  description: z.string().min(1),
  price: z.number().positive(),
  stock_quantity: z.number().int().min(0),
});

export const getAllProducts = async (req: Request, res: Response) => {
  const products = await prisma.product.findMany();
  res.json(products);
};

export const getProductById = async (req: Request, res: Response) => {
  const product = await prisma.product.findUnique({
    where: { id: String(req.params.id) },
  });
  if (!product)
    return res.status(404).json({ error: "Produto não encontrado" });
  res.json(product);
};

export const createProduct = async (req: Request, res: Response) => {
  const parsed = productSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error });
  const product = await prisma.product.create({ data: parsed.data });
  res.status(201).json(product);
};

export const updateProduct = async (req: Request, res: Response) => {
  const parsed = productSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error });
  const product = await prisma.product.update({
    where: { id: String(req.params.id) },
    data: parsed.data,
  });
  res.json(product);
};

export const deleteProduct = async (req: Request, res: Response) => {
  await prisma.product.delete({ where: { id: String(req.params.id) } });
  res.status(204).send();
};
