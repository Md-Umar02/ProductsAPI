const express = require('express');

const app = express();

app.use(express.json());

const products = [
    { id: 1, name: "Phone" },
    { id: 2, name: "Laptop" }
];

app.get('/products', (req, res) => {
    res.json(products);
    console.log(req.params.id);
});

app.get('/products/:id', (req, res) => {
    const productId = parseInt(req.params.id);
    const product = products.find(p => productId === p.id);

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }
    res.json(product)
});

app.post('/add-products', (req, res) => {
    const newProducts = req.body;
    products.push(newProducts);
    res.status(201).json(products)
});

app.put('/products/:id', (req, res) => {
    const productId = parseInt(req.params.id);
    const updatedData = req.body;

    const productIndex = products.findIndex(p => p.id === productId);
    if (productIndex === -1) {
    return res.status(404).json({ error: "Product not found" });
}
    products[productIndex] = { ...products[productIndex], ...updatedData };
    res.json(products[productIndex]);
});

app.delete('/products/:id', (req, res) => {
    const productId = parseInt(req.params.id);
    const productIndex = products.findIndex(p => p.id === productId);

    if (productIndex  === -1) {
        return res.status(404).json({ error: "Product not found" });
    }

    const deletedProduct = products.splice(productIndex, 1); 
    res.json({ message: "Product deleted", deleted: deletedProduct[0] });
});

app.listen(8080, () => {
    console.log("Server running"); 
});