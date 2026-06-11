import express from 'express';
import cors from 'cors';
import db from './src/models/db.js'; // Default import, no curly brackets!
import { getProducts } from './src/controllers/productController.js';

const app = express();
app.use(cors());
app.use(express.json());

// --- CARS API ROUTE (Updated to use your databaseManager) ---
app.get('/api/cars', async (req, res) => {
  try {
    const cars = await db.car.findMany(); // Matches your db.js design pattern
    res.json(cars);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// --- PRODUCTS API ROUTE ---
app.get('/api/products', getProducts);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 API Engine online and listening on http://localhost:${PORT}`);
});