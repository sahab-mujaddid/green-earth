const loadCategories = () => {
  fetch("https://openapi.programming-hero.com/api/categories")
    .then(res => res.json())
    .then(data => showCategories(data.categories))
    .catch(error => console.error("Failed to load categories:", error));
};
const showCategories = (categories) => {
  const categoryContainer = document.getElementById("category-list");
  categoryContainer.innerHTML = "";

  categories.forEach(category => {
    const btn = document.createElement("button");
    btn.id = `cat-btn-${category.id}`;
    btn.className = "cat-btn text-left p-2 hover:bg-[#15803D] hover:text-white rounded";
    btn.textContent = category.category_name;
    btn.onclick = () => {
      loadCategoryPlants(category.id);
      highlightActiveCategory(category.id);
    };
    categoryContainer.appendChild(btn);
  });

  // Load default category
  if (categories.length) {
    loadCategoryPlants(categories[0].id);
    highlightActiveCategory(categories[0].id);
  }
};

// Highlight active category
const highlightActiveCategory = (activeId) => {
  document.querySelectorAll(".cat-btn").forEach(btn => {
    btn.classList.remove("border-red-600", "border-b-4");
  });
  const activeBtn = document.getElementById(`cat-btn-${activeId}`);
  if (activeBtn) activeBtn.classList.add("border-red-600", "border-b-4");
};

// Load  by category
const loadCategoryPlants = (id) => {
  fetch(`https://openapi.programming-hero.com/api/category/${id}`)
    .then(res => res.json())
    .then(data => showProducts(data.plants))
    .catch(error => console.error("Failed to load plants:", error));
};

//  Display product cards
const showProducts = (plants) => {
  const container = document.getElementById("product-list-container");
  container.innerHTML = "";

  if (!plants || !plants.length) {
    container.innerHTML = `<h1 class="col-span-full text-2xl font-bold text-center">No trees found</h1>`;
    return;
  }


  plants.forEach(plant => {
    const card = document.createElement("div");
    card.className = "border-2 border-gray-300 shadow-lg p-4 space-y-4 flex flex-col justify-between";
    card.innerHTML = `
      <img src="${plant.image}" alt="${plant.name}" class="w-full h-40 object-cover rounded">
      <div>
        <p class="text-xl font-semibold" id="${plant.id}">${plant.name}</p>
        <p class="text-sm text-gray-600">${plant.description}</p>
        <p class="text-sm font-medium">Category: ${plant.category}</p>
        <p class="text-lg font-bold">Price: $${plant.price}</p>
      </div>
      <button onclick="addToCart('${plant.id}', '${plant.name}','${plant.price}')" class="bg-green-600 text-white px-4 py-2 rounded">Add to Cart</button>
    `;
    container.appendChild(card);
  });
};
let cart = [];
const addToCart = (id, name, price) => {
  const existingItem = cart.find(item => item.id === id);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ id, name, price, quantity: 1 });
  }
  updateCart();
};


const updateCart = () => {
  const cartList = document.getElementById("cart-list");
  const cartTotal = document.getElementById("cart-total");

  cartList.innerHTML = "";

  if (cart.length === 0) {
    cartList.innerHTML = `<p class="text-gray-500 text-center">Your cart is empty.</p>`;
    cartTotal.textContent = "$0.00";
    return;
  }

  let total = 0;
  cart.forEach(item => {
    const itemTotal = item.quantity * item.price;
    total += itemTotal;
    const itemRow = document.createElement("div");
    itemRow.className = "flex justify-between items-center text-gray-700 mb-2";
    itemRow.innerHTML = `
      <span>${item.name}</span>
      <span class="font-bold">$${itemTotal.toFixed(2)} × ${item.quantity}</span>
      <button onclick="removeFromCart('${item.id}')" class="text-red-500 hover:underline">Remove</button>
    `;
    cartList.appendChild(itemRow);
  });

  cartTotal.textContent = `$${total.toFixed(2)}`;
};

const removeFromCart = (id) => {
  cart = cart.filter(item => item.id !== id);
  updateCart();
};


document.addEventListener("DOMContentLoaded", loadCategories);

