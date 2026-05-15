const express = require('express');

const router = express.Router();

const prisma = require('../prisma/prismaClient');

router.get('/', async (req, res) => {
    const allProducts = await prisma.product.findMany();
    res.json(allProducts);
});

router.get('/:id', async (req, res) => {

    const productId = parseInt(req.params.id);

    const product = await prisma.product.findUnique({
        where: {
            id: productId
        }
    });

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    res.json(product);

});

router.post('/', async (req, res) => {

    const { name } = req.body;

    const newProduct = await prisma.product.create({
        data: {
            name
        }
    });

    res.status(201).json(newProduct);
});

router.put('/:id', async (req, res) => {
    const productId = parseInt(req.params.id);
    const { name } = req.body;
    
    try {
        const updatedProduct = await prisma.product.update({
            where: {
                id: productId
            },
            data: { 
                name
            }
        });
        res.json(updatedProduct);
    }

    catch(error) {
        res.status(404).json({ error: "Product not found" });
    }
    // const productIndex = products.findIndex(p => p.id === productId);
    // if (productIndex === -1) {
    // return res.status(404).json({ error: "Product not found" });
    // }
    // products[productIndex] = { ...products[productIndex], ...updatedData };
    // res.json(products[productIndex]);
});

router.delete('/:id', async (req, res) => {
    const productId = parseInt(req.params.id);

    try {
        const deletedProduct = await prisma.product.delete({
            where: {
                id: productId
            }
        });

        res.json({
            message: "Product Deleted",
            deleted: deletedProduct
        });
    }

    catch(error) {
        res.status(404).json({ error: "Product not found" });
    }
    // const productIndex = products.findIndex(p => p.id === productId);

    // if (productIndex  === -1) {
    //     return res.status(404).json({ error: "Product not found" });
    // }

    // const deletedProduct = products.splice(productIndex, 1); 
    // res.json({ message: "Product deleted", deleted: deletedProduct[0] });
});

module.exports = router;