export function ProductGridView(products = []) {
  const productCards = products.map(product => `
    <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-sm hover:shadow-md transition">
      <div class="flex justify-between items-start">
        <h3 class="text-lg font-bold text-slate-800">${product.name}</h3>
        <span class="bg-green-100 text-green-800 text-xs font-bold px-2.5 py-1 rounded-full">${product.price} kr.</span>
      </div>
      <p class="text-slate-600 text-sm mt-2">${product.description || 'No description provided.'}</p>
      <div class="mt-4 pt-4 border-t border-slate-100 flex justify-between items-center text-xs text-slate-400">
        <span>Stock: ${product.stock} units</span>
        <button class="bg-slate-800 hover:bg-slate-700 text-white px-3 py-1.5 rounded font-medium transition">Add to Cart</button>
      </div>
    </div>
  `).join('');

  return `
    <div class="max-w-6xl mx-auto p-6">
      <h2 class="text-3xl font-extrabold text-slate-800 mb-2">Our Product Catalog</h2>
      <p class="text-slate-500 mb-8">Visual inventory synchronized straight from your Prisma product database table.</p>
      <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        ${productCards || '<p class="col-span-full text-slate-400 italic">No products found.</p>'}
      </div>
    </div>
  `;
}