const products = [
  {id:1,name:"Chicken Sharwama (Single Sausage)",category:"Sharwama",price:2700,tag:"Popular",emoji:"🌯",description:"Chicken shawarma with a single sausage.",image:"https://loremflickr.com/700/500/chicken,shawarma,wrap?lock=1"},
  {id:2,name:"Chicken Sharwama (Double Sausage)",category:"Sharwama",price:3000,tag:"Best Seller",emoji:"🌯",description:"Chicken shawarma with double sausage.",image:"https://loremflickr.com/700/500/chicken,shawarma,sausage,wrap?lock=2"},
  {id:3,name:"Pasta and Beef",category:"Pasta",price:3000,tag:"",emoji:"🍝",description:"A tasty serving of pasta with beef.",image:"https://loremflickr.com/700/500/pasta,beef,spaghetti?lock=3"},
  {id:4,name:"Pasta and Chicken (Medium)",category:"Pasta",price:3800,tag:"",emoji:"🍝",description:"Medium serving of pasta with chicken.",image:"https://loremflickr.com/700/500/pasta,chicken,creamy?lock=4"},
  {id:5,name:"Pasta and Chicken (Big)",category:"Pasta",price:4000,tag:"",emoji:"🍝",description:"Big serving of pasta with chicken.",image:"https://loremflickr.com/700/500/pasta,chicken,large,plate?lock=5"},
  {id:6,name:"Fries and Chicken",category:"Fries",price:4000,tag:"",emoji:"🍟",description:"Crispy fries served with chicken.",image:"https://loremflickr.com/700/500/french,fries,fried,chicken?lock=6"},
  {id:7,name:"Jollof Rice and Beef",category:"Rice",price:2500,tag:"",emoji:"🍛",description:"Nigerian jollof rice served with beef.",image:"https://loremflickr.com/700/500/nigerian,jollof,rice,beef?lock=7"},
  {id:8,name:"Jollof Rice and Chicken (Medium)",category:"Rice",price:3000,tag:"",emoji:"🍛",description:"Medium serving of jollof rice with chicken.",image:"https://loremflickr.com/700/500/jollof,rice,chicken?lock=8"},
  {id:9,name:"Jollof Rice and Chicken (Big)",category:"Rice",price:3500,tag:"",emoji:"🍛",description:"Big serving of jollof rice with chicken.",image:"https://loremflickr.com/700/500/jollof,rice,chicken,food?lock=9"},
  {id:10,name:"Garnished Noodles with Fried Egg",category:"Noodles",price:2000,tag:"",emoji:"🍜",description:"Garnished noodles served with fried egg.",image:"https://loremflickr.com/700/500/noodles,fried,egg?lock=10"},
  {id:11,name:"Spicy Noodles",category:"Noodles",price:2500,tag:"Spicy",emoji:"🍜",description:"A hot and spicy serving of noodles.",image:"https://loremflickr.com/700/500/spicy,noodles,asian?lock=11"},
  {id:12,name:"Asun",category:"Asun",price:1500,tag:"",emoji:"🥩",description:"Spicy Nigerian peppered goat meat.",image:"https://loremflickr.com/700/500/asun,peppered,goat,meat?lock=12"},
  {id:13,name:"Barbecue Fish",category:"Barbecue",price:10000,tag:"",emoji:"🐟",description:"BBQ fish served with fries, plantain and sauce.",image:"https://loremflickr.com/700/500/barbecue,grilled,whole,fish?lock=13"},
  {id:14,name:"Meat (Small)",category:"Protein",price:500,tag:"Add-on",emoji:"🥩",description:"Extra meat portion.",image:"https://loremflickr.com/700/500/grilled,beef,meat,pieces?lock=14"},
  {id:15,name:"Meat (Large)",category:"Protein",price:1000,tag:"Add-on",emoji:"🥩",description:"Large extra meat portion.",image:"https://loremflickr.com/700/500/roast,beef,meat,steak?lock=15"},
  {id:16,name:"Fish",category:"Protein",price:1000,tag:"Add-on",emoji:"🐟",description:"Extra fish portion.",image:"https://loremflickr.com/700/500/grilled,fish,fillet?lock=16"},
  {id:17,name:"Egg",category:"Protein",price:400,tag:"Add-on",emoji:"🍳",description:"Add an egg to your meal.",image:"https://loremflickr.com/700/500/fried,egg,breakfast?lock=17"},
  {id:18,name:"Ponmo (Small)",category:"Protein",price:200,tag:"Add-on",emoji:"🍖",description:"Small ponmo portion.",image:"https://loremflickr.com/700/500/ponmo,assorted,meat?lock=18"},
  {id:19,name:"Ponmo (Large)",category:"Protein",price:500,tag:"Add-on",emoji:"🍖",description:"Large ponmo portion.",image:"https://loremflickr.com/700/500/ponmo,peppered,meat?lock=19"},
  {id:20,name:"Chicken (Medium)",category:"Protein",price:2000,tag:"Add-on",emoji:"🍗",description:"Medium chicken portion.",image:"https://loremflickr.com/700/500/fried,chicken,leg?lock=20"},
  {id:21,name:"Chicken (Big)",category:"Protein",price:3000,tag:"Add-on",emoji:"🍗",description:"Large chicken portion.",image:"https://loremflickr.com/700/500/roast,chicken,drumstick?lock=21"},
  {id:22,name:"Parfait",category:"Bowls and Drinks",price:3500,tag:"",emoji:"🍨",description:"A chilled parfait treat.",image:"https://loremflickr.com/700/500/yogurt,fruit,parfait,granola?lock=22"},
  {id:23,name:"Zobo Drink",category:"Bowls and Drinks",price:1000,tag:"",emoji:"🥤",description:"Refreshing zobo drink.",image:"https://loremflickr.com/700/500/hibiscus,zobo,drink,red?lock=23"},
  {id:24,name:"Soft Drinks",category:"Bowls and Drinks",price:500,tag:"",emoji:"🥤",description:"Chilled soft drink.",image:"https://loremflickr.com/700/500/soft,drink,soda,glass?lock=24"},
  {id:25,name:"Bottle Water",category:"Bowls and Drinks",price:300,tag:"",emoji:"💧",description:"Bottled drinking water.",image:"https://loremflickr.com/700/500/bottled,water?lock=25"},
  {id:26,name:"Energy Drinks",category:"Bowls and Drinks",price:600,tag:"",emoji:"⚡",description:"Energy drink.",image:"https://loremflickr.com/700/500/energy,drink,can?lock=26"},
  {id:27,name:"Coleslaw",category:"Sides",price:500,tag:"Side",emoji:"🥗",description:"Fresh coleslaw side.",image:"https://loremflickr.com/700/500/coleslaw,cabbage,salad?lock=27"},
  {id:28,name:"Plantain",category:"Sides",price:500,tag:"Side",emoji:"🍌",description:"A serving of fried plantain.",image:"https://loremflickr.com/700/500/fried,plantain,dodo?lock=28"},
  {id:29,name:"Jollof/Fried Rice (Per Scoop)",category:"Extras",price:500,tag:"Extra",emoji:"🍚",description:"Extra scoop of jollof or fried rice.",image:"https://loremflickr.com/700/500/jollof,rice,fried,rice?lock=29"}
];
const WHATSAPP_NUMBER = "2347081992566";
const money = value => "₦" + Number(value).toLocaleString("en-NG");
let cart = [];
let activeCategory = "All";
const menuGrid = document.getElementById("menuGrid");
const cartDrawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("overlay");
const toast = document.getElementById("toast");

function renderMenu() {
  const query = document.getElementById("menuSearch").value.trim().toLowerCase();
  const shown = products.filter(p => (activeCategory === "All" || p.category === activeCategory) && (p.name.toLowerCase().includes(query) || p.category.toLowerCase().includes(query) || p.description.toLowerCase().includes(query)));
  menuGrid.innerHTML = shown.length ? shown.map(p =>
    '<article class="menu-card"><div class="menu-photo"><img src="' + p.image + '" alt="' + p.name.replace(/"/g, "&quot;") + '" loading="lazy" onerror="this.style.display=\'none\';this.parentElement.classList.add(\'image-fallback\')"><span class="menu-tag">' + (p.tag || p.category) + '</span></div><div class="menu-info"><span class="menu-category">' + p.category + '</span><h3 class="menu-name">' + p.name + '</h3><p class="menu-description">' + p.description + '</p><div class="menu-bottom"><strong class="menu-price">' + money(p.price) + '</strong><button class="add-button" data-add="' + p.id + '">Add +</button></div></div></article>'
  ).join("") : '<div class="no-results">No menu items match that search. Try another name or category.</div>';
}
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2200);
}
function addToCart(id) {
  const product = products.find(p => p.id === Number(id));
  if (!product) return;
  const existing = cart.find(item => item.id === product.id);
  if (existing) existing.quantity += 1;
  else cart.push({...product, quantity:1});
  renderCart();
  showToast(product.name + " added to cart");
}
function changeQuantity(id, amount) {
  const item = cart.find(p => p.id === Number(id));
  if (!item) return;
  item.quantity += amount;
  if (item.quantity <= 0) cart = cart.filter(p => p.id !== item.id);
  renderCart();
}
function renderCart() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  document.getElementById("cartCount").textContent = count;
  document.getElementById("drawerCount").textContent = "(" + count + " items)";
  document.getElementById("cartTotalItems").textContent = count + (count === 1 ? " item" : " items");
  document.getElementById("cartSubtotal").textContent = money(total);
  const container = document.getElementById("cartItems");
  if (!cart.length) {
    container.innerHTML = '<div class="empty-cart"><h3>Your cart is empty</h3><p>Add your favourites from our menu.</p><button class="primary-button" id="continueShopping">Browse Menu ↗</button></div>';
    return;
  }
  container.innerHTML = cart.map(item =>
    '<div class="cart-row"><div><h4>' + item.name + '</h4><span class="cart-price">' + money(item.price * item.quantity) + '</span><div class="cart-row-actions"><button data-qty="' + item.id + '" data-change="-1" aria-label="Decrease quantity">−</button><span>' + item.quantity + '</span><button data-qty="' + item.id + '" data-change="1" aria-label="Increase quantity">+</button><button class="remove-item" data-remove="' + item.id + '">Remove</button></div></div></div>'
  ).join("");
}
function openCart() {
  cartDrawer.classList.add("open");
  overlay.classList.add("show");
  cartDrawer.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}
function closeCart() {
  cartDrawer.classList.remove("open");
  overlay.classList.remove("show");
  cartDrawer.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}
function prepareOrderText() {
  return cart.map(item => item.quantity + "x " + item.name + " — " + money(item.price * item.quantity)).join("\n") +
    "\n\nTotal items: " + cart.reduce((sum, item) => sum + item.quantity, 0) +
    "\nTotal: " + money(cart.reduce((sum, item) => sum + item.price * item.quantity, 0));
}

menuGrid.addEventListener("click", event => {
  const button = event.target.closest("[data-add]");
  if (button) addToCart(button.dataset.add);
});
document.getElementById("categoryFilters").addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  document.querySelectorAll(".filter-chip").forEach(chip => chip.classList.toggle("active", chip === button));
  renderMenu();
});
document.querySelectorAll("[data-jump-category]").forEach(link => link.addEventListener("click", () => {
  activeCategory = link.dataset.jumpCategory;
  document.querySelectorAll(".filter-chip").forEach(chip => chip.classList.toggle("active", chip.dataset.category === activeCategory));
  renderMenu();
}));
document.getElementById("menuSearch").addEventListener("input", renderMenu);
document.getElementById("openCart").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);
document.getElementById("cartItems").addEventListener("click", event => {
  const quantityButton = event.target.closest("[data-qty]");
  const removeButton = event.target.closest("[data-remove]");
  if (quantityButton) changeQuantity(quantityButton.dataset.qty, Number(quantityButton.dataset.change));
  if (removeButton) {
    cart = cart.filter(item => item.id !== Number(removeButton.dataset.remove));
    renderCart();
  }
  if (event.target.closest("#continueShopping")) {
    closeCart();
    document.getElementById("menu").scrollIntoView({behavior:"smooth"});
  }
});
document.getElementById("clearCart").addEventListener("click", () => {
  cart = [];
  renderCart();
  showToast("Cart cleared");
});
document.getElementById("checkoutButton").addEventListener("click", () => {
  if (!cart.length) {
    showToast("Your cart is empty");
    return;
  }
  document.getElementById("orderDetails").value = prepareOrderText();
  closeCart();
  document.getElementById("contact").scrollIntoView({behavior:"smooth"});
  showToast("Add your details to complete the order");
});
document.getElementById("orderForm").addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const location = document.getElementById("preferredLocation").value;
  const order = document.getElementById("orderDetails").value.trim();
  if (!name || !phone || !location || !order) {
    showToast("Please complete all order details");
    return;
  }
  const message = "Good day, Damsam Treats. I would like to place an order.\n\nName: " + name + "\nPhone: " + phone + "\nPreferred location: " + location + "\n\nMy order:\n" + order + "\n\nPlease confirm my order. Thank you.";
  window.open("https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message), "_blank", "noopener");
});
document.getElementById("menuToggle").addEventListener("click", () => {
  const nav = document.getElementById("mainNav");
  const opened = nav.classList.toggle("open");
  document.getElementById("menuToggle").setAttribute("aria-expanded", String(opened));
});
document.querySelectorAll("#mainNav a").forEach(link => link.addEventListener("click", () => {
  document.getElementById("mainNav").classList.remove("open");
  document.getElementById("menuToggle").setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();
renderMenu();
renderCart();