var FIELD = [
  { id: "oil", name: "Coast olive oil", price: 18, note: "A half litre, cold pressed.", color: "#d8c27a" },
  { id: "oats", name: "Stone-milled oats", price: 6, note: "A kilogram for the week.", color: "#e6d7b8" },
  { id: "coffee", name: "Morning coffee", price: 14, note: "Whole beans, 250 grams.", color: "#6b4634" },
  { id: "honey", name: "Heather honey", price: 11, note: "A jar from the late flowers.", color: "#e0a045" },
  { id: "tomatoes", name: "Winter tomatoes", price: 5, note: "A small box, ripe now.", color: "#c4552a" },
  { id: "loaf", name: "Country loaf", price: 4, note: "Baked this morning.", color: "#c49a6c" }
];
var KEY = "field-grain-cart";

function fieldMoney(cents) { return "$" + cents.toFixed(0); }

function fieldGet(id) {
  return FIELD.filter(function (item) { return item.id === id; })[0] || null;
}

function fieldCart() {
  try { return JSON.parse(localStorage.getItem(KEY)) || {}; }
  catch (error) { return {}; }
}

function fieldSave(cart) { localStorage.setItem(KEY, JSON.stringify(cart)); }

function fieldCount() {
  return Object.keys(fieldCart()).reduce(function (sum, id) { return sum + fieldCart()[id]; }, 0);
}

function fieldAdd(id) {
  var cart = fieldCart();
  cart[id] = (cart[id] || 0) + 1;
  fieldSave(cart);
}

function fieldSet(id, qty) {
  var cart = fieldCart();
  if (qty <= 0) delete cart[id];
  else cart[id] = qty;
  fieldSave(cart);
}

function fieldTotal() {
  var cart = fieldCart();
  return Object.keys(cart).reduce(function (sum, id) {
    var item = fieldGet(id);
    return sum + (item ? item.price * cart[id] : 0);
  }, 0);
}

function fieldBadge() {
  var node = document.getElementById("cart-count");
  if (node) node.textContent = String(fieldCount());
}
