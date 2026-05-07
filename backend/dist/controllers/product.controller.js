"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteProduct = exports.updateProduct = exports.createProduct = exports.getProductById = exports.getAllProducts = void 0;
const client_1 = require("@prisma/client");
const zod_1 = require("zod");
const prisma = new client_1.PrismaClient();
const productSchema = zod_1.z.object({
    name: zod_1.z.string().min(1),
    description: zod_1.z.string().min(1),
    price: zod_1.z.number().positive(),
    stock_quantity: zod_1.z.number().int().min(0),
});
const getAllProducts = async (req, res) => {
    const products = await prisma.product.findMany();
    res.json(products);
};
exports.getAllProducts = getAllProducts;
const getProductById = async (req, res) => {
    const product = await prisma.product.findUnique({
        where: { id: String(req.params.id) },
    });
    if (!product)
        return res.status(404).json({ error: "Produto não encontrado" });
    res.json(product);
};
exports.getProductById = getProductById;
const createProduct = async (req, res) => {
    const parsed = productSchema.safeParse(req.body);
    if (!parsed.success)
        return res.status(400).json({ error: parsed.error });
    const product = await prisma.product.create({ data: parsed.data });
    res.status(201).json(product);
};
exports.createProduct = createProduct;
const updateProduct = async (req, res) => {
    const parsed = productSchema.safeParse(req.body);
    if (!parsed.success)
        return res.status(400).json({ error: parsed.error });
    const product = await prisma.product.update({
        where: { id: String(req.params.id) },
        data: parsed.data,
    });
    res.json(product);
};
exports.updateProduct = updateProduct;
const deleteProduct = async (req, res) => {
    await prisma.product.delete({ where: { id: String(req.params.id) } });
    res.status(204).send();
};
exports.deleteProduct = deleteProduct;
