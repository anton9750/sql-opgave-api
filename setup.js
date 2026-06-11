const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log("🚀 Starting clean creation of the full-stack workspace...");

// Define all directories that must exist
const directories = [
  path.join(__dirname, 'backend'),
  path.join(__dirname, 'backend', 'prisma'),
  path.join(__dirname, 'backend', 'src'),
  path.join(__dirname, 'backend', 'src', 'controllers'),
  path.join(__dirname, 'backend', 'src', 'models'),
  path.join(__dirname, 'backend', 'src', 'router'),
  path.join(__dirname, 'backend', 'src', 'services'),
  path.join(__dirname, 'frontend'),
  path.join(__dirname, 'frontend', 'public'),
  path.join(__dirname, 'frontend', 'src'),
  path.join(__dirname, 'frontend', 'src', 'controllers'),
  path.join(__dirname, 'frontend', 'src', 'models'),
  path.join(__dirname, 'frontend', 'src', 'router'),
  path.join(__dirname, 'frontend', 'src', 'services')
];

// Create folders safely line-by-line
directories.forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});

// Helper function to cleanly generate files
const buildFile = (targetPath, data) => {
  fs.writeFileSync(path.join(__dirname, targetPath), data.trim() + '\n', 'utf8');
};

// 1. ROOT package.json
buildFile('package.json', JSON.stringify({
  "name": "webshop-workspace",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "install:all": "npm install && cd backend && npm install && cd ../frontend && npm install",
    "db:generate": "cd backend && npx prisma generate",
    "dev:backend": "cd backend && node server.js",
    "dev:frontend": "cd frontend && npx vite"
  }
}, null, 2));

// 2. BACKEND APP
buildFile('backend/package.json', JSON.stringify({
  "name": "webshop-backend",
  "version": "1.0.0",
  "type": "module",
  "dependencies": {
    "@prisma/client": "^7.8.0",
    "dotenv": "^16.4.5",
    "express": "^4.19.2"
  },
  "devDependencies": {
    "prisma": "^7.8.0"
  }
}, null, 2));

buildFile('backend/.env', `
DATABASE_URL="mysql://root:Mandalore667.@localhost:3306/webshop"
PORT=3000
`);

buildFile('backend/prisma.config.ts', `
import { defineConfig } from 'prisma';

export default defineConfig({
  schema: './prisma/schema.prisma',
});
`);

buildFile('backend/prisma/schema.prisma', `
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "mysql"
}

model Car {
  id    Int    @id @default(autoincrement())
  brand String
  model String
  year  Int
}
`);

buildFile('backend/src/models/db.js', `
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default prisma;
`);

buildFile('backend/src/controllers/carController.js', `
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
`);

buildFile('backend/server.js', `
import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import { carController } from './src/controllers/carController.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.get('/api/cars', carController.listCars);

app.listen(PORT, () => {
  console.log(\`\\n🚀 Backend Engine active at http://localhost:\${PORT}\`);
});
`);

// 3. FRONTEND APP
buildFile('frontend/package.json', JSON.stringify({
  "name": "webshop-frontend",
  "version": "1.0.0",
  "type": "module",
  "devDependencies": {
    "@tailwindcss/vite": "^4.0.0",
    "tailwindcss": "^4.0.0",
    "vite": "^5.4.21"
  }
}, null, 2));

buildFile('frontend/vite.config.js', `
import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [tailwindcss()],
  server: {
    port: 5173,
    proxy: {
      '/api': 'http://localhost:3000'
    }
  }
});
`);

buildFile('frontend/index.html', `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Webshop Client</title>
</head>
<body class="bg-slate-900 text-white flex items-center justify-center min-h-screen">
    <div class="text-center">
        <h1 class="text-4xl font-bold text-cyan-400 mb-4">Webshop Dashboard</h1>
        <p class="text-slate-400">Frontend and Backend are successfully communicating via Monorepo Architecture.</p>
        <div id="app" class="mt-6 p-4 bg-slate-800 rounded-lg shadow-xl">Connecting to database...</div>
    </div>
    <script type="module" src="/src/main.js"></script>
</body>
</html>
`);

buildFile('frontend/src/style.css', `
@import "tailwindcss";
`);

buildFile('frontend/src/main.js', `
import './style.css';

async function fetchCars() {
  const container = document.getElementById('app');
  try {
    const res = await fetch('/api/cars');
    const data = await res.json();
    if (data.length === 0) {
      container.innerHTML = "Database connected successfully! No cars available yet.";
      return;
    }
    container.innerHTML = JSON.stringify(data, null, 2);
  } catch (err) {
    container.innerHTML = \`<span class="text-red-400">Error connecting to server: \${err.message}</span>\`;
  }
}
fetchCars();
`);

console.log("✨ Folders and files built accurately!");
console.log("📦 Running package installation process...");

try {
  execSync('npm run install:all', { stdio: 'inherit' });
  console.log("\n✅ Setup complete!");
  console.log("\n👉 Run these to test your work:");
  console.log("1. npm run db:generate");
  console.log("2. npm run dev:backend");
  console.log("3. npm run dev:frontend");
} catch (error) {
  console.error("❌ Auto-installation stalled. Try running 'npm run install:all' manually.");
}