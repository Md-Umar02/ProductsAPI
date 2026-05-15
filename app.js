const express = require('express');

const app = express();

const productRoutes  = require('./routes/productRoutes.js');

app.use(express.json());

app.use('/', productRoutes);

app.listen(8080, () => {
    console.log("Server running"); 
});