import db from './db.js'; // Default import (databaseManager)

export const ProductModel = {
  getAllProducts: async () => {
    // Leverage your upgraded abstraction layer safely
    return await db.product.findMany(); 
  }
};