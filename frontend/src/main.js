import './style.css'; // Keeps your Tailwind styling intact

// 1. Core Target Node references
const app = document.querySelector('#app');

// --- FIXED LAYOUT COMPONENTS ---
// These sit outside the main dynamic content block so they stay visible permanently.
function renderNavbar() {
  return `
    <nav class="bg-slate-900 text-white px-6 py-4 flex justify-between items-center shadow-md">
      <div class="flex items-center space-x-2">
        <span class="text-2xl">🏎️</span>
        <span class="font-bold text-xl tracking-tight">CarBase Studio</span>
      </div>
      <div class="flex space-x-6 font-medium text-sm sm:text-base">
        <a href="#/" class="hover:text-indigo-400 transition">Home</a>
        <a href="#/cars" class="hover:text-indigo-400 transition">Cars</a>
        <a href="#/products" class="hover:text-indigo-400 transition">Products</a>
        <a href="#/profile" class="hover:text-indigo-400 transition">Profile</a>
        <a href="#/login" class="bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-lg transition text-xs sm:text-sm -mt-1.5">Login</a>
      </div>
    </nav>
  `;
}

function renderFooter() {
  return `
    <footer class="bg-slate-900 text-slate-400 text-center py-6 border-t border-slate-800 mt-auto w-full">
      <p class="text-xs sm:text-sm">&copy; 2026 CarBase Workspace. All rights reserved.</p>
    </footer>
  `;
}

// Ensure the page body wraps cleanly into a column layout so the footer stays pinned to the bottom
document.body.className = "bg-slate-50 min-h-screen flex flex-col antialiased text-slate-800";

// Set up the structural shell frames instantly, targeting a generic #main-viewport container for router updates
app.className = "flex flex-col min-h-screen";
app.innerHTML = `
  ${renderNavbar()}
  <main id="main-viewport" class="flex-grow"></main>
  ${renderFooter()}
`;

const viewport = document.getElementById('main-viewport');

// --- VIEW 1: The Landing Homepage ---
function renderHomeView() {
  viewport.innerHTML = `
    <div class="flex flex-col items-center justify-center min-h-[70vh] text-center px-4 max-w-2xl mx-auto">
      <h1 class="text-4xl sm:text-5xl font-extrabold text-slate-800 tracking-tight mb-4">
        Welcome to the Car Base 🏎️
      </h1>
      <p class="text-base sm:text-lg text-slate-600 mb-8">
        Your ultimate local garage management system. Explore live telemetry data, manage products, and view inventory records instantly.
      </p>
      <div class="flex flex-wrap gap-4 justify-center">
        <a href="#/cars" class="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-3 rounded-lg shadow-md transition transform hover:-translate-y-0.5">
          View Cars Database →
        </a>
        <a href="#/products" class="bg-slate-800 hover:bg-slate-700 text-white font-semibold px-6 py-3 rounded-lg shadow-md transition transform hover:-translate-y-0.5">
          Browse Products Grid
        </a>
      </div>
    </div>
  `;
}

// --- VIEW 2: The Cars Data View ---
async function renderCarsView() {
  viewport.innerHTML = `
    <div class="max-w-4xl mx-auto p-6">
      <h2 class="text-3xl font-bold text-slate-800 mb-2">Car Inventory Database</h2>
      <p class="text-slate-500 mb-6">Live row data returned straight from your MySQL car table model tier.</p>
      <div id="cars-loader" class="text-slate-500 italic animate-pulse">Fetching live rows...</div>
      <div id="cars-list" class="grid gap-4 sm:grid-cols-2 mt-4"></div>
    </div>
  `;

  const carsListContainer = document.getElementById('cars-list');
  const loader = document.getElementById('cars-loader');

  try {
    const response = await fetch('/api/cars'); 
    const cars = await response.json();
    loader.remove();

    if (cars.length === 0) {
      carsListContainer.innerHTML = `<p class="text-slate-500">The MySQL table is currently empty.</p>`;
      return;
    }

    carsListContainer.innerHTML = cars.map(car => `
      <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-sm hover:shadow-md transition">
        <span class="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-full">${car.year}</span>
        <h3 class="text-xl font-bold text-slate-800 mt-2">${car.brand}</h3>
        <p class="text-slate-600 text-sm">${car.model}</p>
        <span class="text-xs text-slate-400 block mt-4 font-mono">Row Entry ID: #${car.id}</span>
      </div>
    `).join('');
  } catch (error) {
    loader.innerHTML = `<div class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">❌ Failed to connect to the backend API engine.</div>`;
  }
}

// --- NEW VIEW 3: The Products Grid View ---
async function renderProductsView() {
  viewport.innerHTML = `
    <div class="max-w-6xl mx-auto p-6">
      <h2 class="text-3xl font-extrabold text-slate-800 mb-2">Our Product Catalog</h2>
      <p class="text-slate-500 mb-6">Visual grid inventory pulling directly from your live database tables.</p>
      <div id="products-loader" class="text-slate-500 italic animate-pulse">Loading catalog inventory...</div>
      <div id="products-list" class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 mt-4"></div>
    </div>
  `;

  const productsListContainer = document.getElementById('products-list');
  const loader = document.getElementById('products-loader');

  try {
    const response = await fetch('/api/products');
    const products = await response.json();
    loader.remove();

    if (products.length === 0) {
      productsListContainer.innerHTML = `<p class="text-slate-500 col-span-full italic">No items found in your product table models.</p>`;
      return;
    }

    productsListContainer.innerHTML = products.map(product => `
      <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-sm hover:shadow-md transition flex flex-col justify-between">
        <div>
          <div class="flex justify-between items-start gap-2">
            <h3 class="text-lg font-bold text-slate-800 leading-tight">${product.name}</h3>
            <span class="bg-green-100 text-green-800 text-xs font-bold px-2.5 py-1 rounded-full whitespace-nowrap">${product.price} kr.</span>
          </div>
          <p class="text-slate-600 text-sm mt-2">${product.description || 'No custom details description provided.'}</p>
        </div>
        <div class="mt-4 pt-4 border-t border-slate-100 flex justify-between items-center text-xs text-slate-400">
          <span>Stock availability: <strong>${product.stock}</strong> units</span>
          <button class="bg-slate-800 hover:bg-slate-700 text-white px-3 py-1.5 rounded font-medium transition">Add to Cart</button>
        </div>
      </div>
    `).join('');
  } catch (error) {
    loader.innerHTML = `<div class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg col-span-full">❌ Error connecting to your backend product routes.</div>`;
  }
}

// --- NEW VIEW 4: The Login Page View ---
function renderLoginView() {
  viewport.innerHTML = `
    <div class="max-w-md mx-auto my-12 p-8 bg-white border border-slate-200 rounded-2xl shadow-sm mx-4 sm:mx-auto">
      <h2 class="text-2xl font-bold text-slate-800 mb-1 text-center">Welcome Back</h2>
      <p class="text-slate-500 text-sm text-center mb-6">Log into your workspace customer account profile</p>
      <form id="login-form" class="space-y-4" onsubmit="event.preventDefault(); window.location.hash = '#/profile';">
        <div>
          <label class="block text-sm font-semibold text-slate-700 mb-1">Email Address</label>
          <input type="email" placeholder="admin@legion.com" required class="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500">
        </div>
        <div>
          <label class="block text-sm font-semibold text-slate-700 mb-1">Password</label>
          <input type="password" placeholder="••••••••" required class="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500">
        </div>
        <button type="submit" class="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 rounded-lg transition shadow-sm mt-2">
          Sign In
        </button>
      </form>
    </div>
  `;
}

// --- NEW VIEW 5: The Profile Page View ---
function renderProfileView() {
  viewport.innerHTML = `
    <div class="max-w-2xl mx-auto p-6">
      <div class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col sm:flex-row items-center gap-6">
        <div class="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center text-3xl shadow-inner">👤</div>
        <div class="text-center sm:text-left">
          <h2 class="text-2xl font-bold text-slate-800">Admin Account User</h2>
          <p class="text-sm text-indigo-600 font-medium">System Engineer Tier</p>
          <p class="text-slate-500 text-sm mt-2">Connected Database Instance ID: webshop@localhost:3306</p>
        </div>
      </div>
    </div>
  `;
}

// --- ROUTER ENGINE UPGRADE ---
function handleRouting() {
  const path = window.location.hash || '#/';

  if (path === '#/' || path === '') {
    renderHomeView();
  } else if (path === '#/cars') {
    renderCarsView();
  } else if (path === '#/products') {
    renderProductsView();
  } else if (path === '#/login') {
    renderLoginView();
  } else if (path === '#/profile') {
    renderProfileView();
  } else {
    // 404 Fallback page
    viewport.innerHTML = `
      <div class="text-center py-20">
        <h1 class="text-4xl font-black text-red-500">404</h1>
        <p class="text-slate-600 my-2">Page not found.</p>
        <a href="#/" class="text-indigo-600 underline">Go Back Home</a>
      </div>
    `;
  }
}

// Listen for browser navigation changes or page refreshes
window.addEventListener('hashchange', handleRouting);
window.addEventListener('load', handleRouting);