import { PrismaClient } from '@prisma/client';
import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

let prisma;
try {
  prisma = new PrismaClient();
} catch (e) {
  console.warn("⚠️ Prisma client initializing...");
}

// Direct connection pool using your verified environment URL string
const nativePool = mysql.createPool(process.env.DATABASE_URL);

const databaseManager = {
  car: {
    findMany: async () => {
      try {
        // Try reading via Prisma engine
        return await prisma.car.findMany();
      } catch (err) {
        // Direct native database query fallback using lowercase table name
        const [rows] = await nativePool.query('SELECT * FROM car');
        return rows;
      }
    }
  },
  // 🌟 ADD THE PRODUCT LAYER HERE
  product: {
    findMany: async () => {
      try {
        // Try reading via Prisma engine
        return await prisma.product.findMany();
      } catch (err) {
        // Direct native database query fallback using lowercase table name
        const [rows] = await nativePool.query('SELECT * FROM product');
        return rows;
      }
    }
  }
};

export default databaseManager;