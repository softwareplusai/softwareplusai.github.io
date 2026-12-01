var FIELD = [
  { id: "oil", name: "Coast olive oil", price: 18, size: "500 ml", note: "Half a litre, cold pressed. Peppery at the end, good on tomatoes and warm bread.", photo: "media/oil.webp" },
  { id: "oats", name: "Stone-milled oats", price: 6, size: "1 kg", note: "A kilogram for the week. They cook thick, the way a Saturday breakfast should.", photo: "media/oats.webp" },
  { id: "coffee", name: "Morning coffee", price: 14, size: "250 g", note: "Whole beans, 250 grams. Chocolate and a little citrus. Ground when you ask.", photo: "media/coffee.webp" },
  { id: "honey", name: "Heather honey", price: 11, size: "340 g", note: "A jar from the late flowers. Dark, slow, and better than sugar in tea.", photo: "media/honey.webp" },
  { id: "tomatoes", name: "Vine tomatoes", price: 5, size: "A small box", note: "A small box, picked ripe. Eat them the day you take them home.", photo: "media/tomatoes.webp" },
  { id: "loaf", name: "Country loaf", price: 4, size: "One loaf", note: "Baked this morning. A crackly crust and a soft middle. Best today.", photo: "media/loaf.webp" }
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

function fieldAdd(id, qty) {
  var cart = fieldCart();
  cart[id] = (cart[id] || 0) + (qty || 1);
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
