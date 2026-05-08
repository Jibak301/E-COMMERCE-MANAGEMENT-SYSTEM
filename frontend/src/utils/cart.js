// 🔥 GET CART
export const getCart = () => {
  try {
    return JSON.parse(localStorage.getItem("cart")) || [];
  } catch {
    return [];
  }
};

// 🔥 SAVE CART + TRIGGER UI UPDATE
const saveCart = (cart) => {
  localStorage.setItem("cart", JSON.stringify(cart));
  window.dispatchEvent(new Event("cartUpdated"));
};

// 🔥 ADD TO CART
export const addToCart = (product) => {
  if (!product) return;

  // ❌ BLOCK OUT OF STOCK
  if (product.stockStatus === "out_of_stock") {
    alert("❌ Product is out of stock");
    return;
  }

  let cart = getCart();

  const existing = cart.find((i) => i._id === product._id);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      _id: product._id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1,

      // 🔥 IMPORTANT FOR ORDERS
      seller: product.seller?._id || product.seller,

      // 🔥 KEEP STOCK INFO
      stockStatus: product.stockStatus || "in_stock",
    });
  }

  saveCart(cart);
};

// 🔥 REMOVE ITEM
export const removeFromCart = (id) => {
  const cart = getCart().filter((i) => i._id !== id);
  saveCart(cart);
};

// 🔥 UPDATE QUANTITY
export const updateQty = (id, qty) => {
  let cart = getCart();

  cart = cart.map((i) =>
    i._id === id ? { ...i, quantity: qty > 0 ? qty : 1 } : i,
  );

  saveCart(cart);
};

// 🔥 CLEAR CART
export const clearCart = () => {
  localStorage.removeItem("cart");
  window.dispatchEvent(new Event("cartUpdated"));
};

// 🔥 GET TOTAL PRICE
export const getTotal = () => {
  return getCart().reduce((sum, item) => sum + item.price * item.quantity, 0);
};

// 🔥 GET TOTAL ITEMS COUNT
export const getCartCount = () => {
  return getCart().reduce((sum, item) => sum + item.quantity, 0);
};
