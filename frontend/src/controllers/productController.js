import { ProductGridView } from '../views/ProductGridView.js';

export async function initProductController(container) {
  // 1. Show an instant structural loading state inside our main container
  container.innerHTML = `<div class="text-center py-20 text-slate-400 animate-pulse">Loading catalog inventory...</div>`;

  try {
    // 2. Fetch data directly from your backend's product endpoint
    const response = await fetch('/api/products');
    const products = await response.json();

    // 3. Pass the raw database values straight into our View Component compiler
    container.innerHTML = ProductGridView(products);
  } catch (error) {
    container.innerHTML = `
      <div class="max-w-md mx-auto my-12 p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl">
        <strong>Error loading catalog:</strong> Unable to connect to backend product API endpoints.
      </div>
    `;
  }
}