import prisma from '../models/db.js';

export const carController = {
  async listCars(req, res) {
    try {
      const cars = await prisma.car.findMany();
      res.json(cars);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
};