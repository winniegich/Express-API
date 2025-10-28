import express from 'express';
import { createProducts, getProducts, getProduct, updateProduct, deleteProduct } from "./controllers/products.ts";

const app = express();

app.use (express.json());


// products routes
app.get('/products', getProducts);
app.post('/products', createProducts);
app.get('/products/:id', getProduct);
app.patch('/products/:id', updateProduct);
app.delete('/products/:id', deleteProduct);

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});