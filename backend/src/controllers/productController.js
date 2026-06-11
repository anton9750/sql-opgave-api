import { ProductModel } from '../models/productModel.js';

export const getProducts = async (req, res) => {
  try {
    const products = await ProductModel.getAllProducts();
    res.json(products); // Returns the array of rows to your frontend client fetch
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ error: 'Failed to extract product database rows.' });
  }
};