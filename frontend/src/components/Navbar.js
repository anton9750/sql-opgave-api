export function renderNavbar() {
  return `
    <nav class="bg-slate-900 text-white px-6 py-4 flex justify-between items-center shadow-md">
      <div class="flex items-center space-x-2">
        <span class="text-2xl">🏎️</span>
        <span class="font-bold text-xl tracking-tight">CarBase Studio</span>
      </div>
      <div class="flex space-x-6 font-medium">
        <a href="#/" class="hover:text-indigo-400 transition">Home</a>
        <a href="#/products" class="hover:text-indigo-400 transition">Products</a>
        <a href="#/profile" class="hover:text-indigo-400 transition">Profile</a>
        <a href="#/login" class="bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-lg transition text-sm -mt-1">Login</a>
      </div>
    </nav>
  `;
}