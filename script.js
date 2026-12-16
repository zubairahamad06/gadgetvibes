
/* ==========================================
   GADGET VIBES - COMPLETE JAVASCRIPT
========================================== */

const WHATSAPP_NUMBER = "916379249482";


/* PRODUCT CATALOGUE */

const products = [
  {id:1,name:"Studio Wireless Headphones",category:"headphones",label:"BEST SELLER",price:1499,image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=85"},
  {id:2,name:"Everyday Bluetooth Headphones",category:"headphones",label:"AUDIO",price:1199,image:"https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=800&q=85"},
  {id:3,name:"True Wireless Earbuds",category:"earbuds",label:"POPULAR",price:999,image:"https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=800&q=85"},
  {id:4,name:"Compact In-Ear Buds",category:"earbuds",label:"EVERYDAY",price:799,image:"https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=800&q=85"},
  {id:5,name:"Classic Analog Watch",category:"watches",label:"TIMELESS",price:1299,image:"https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=800&q=85"},
  {id:6,name:"Minimal Dial Watch",category:"watches",label:"STYLE",price:1099,image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=85"},
  {id:7,name:"Smart Fitness Watch",category:"watches",label:"SMART TECH",price:1799,image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=85"},
  {id:8,name:"Digital Sport Watch",category:"watches",label:"SPORT",price:899,image:"https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=800&q=85"},
  {id:9,name:"Elegant Women's Watch",category:"watches",label:"NEW STYLE",price:1499,image:"https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=800&q=85"}
];

const money = value => `₹${Number(value).toLocaleString("en-IN")}`;

const grid = document.getElementById("productGrid");

let cart = JSON.parse(localStorage.getItem("gadgetVibesCart") || "[]");


/* SAVE CART */

function saveCart() {
  localStorage.setItem("gadgetVibesCart", JSON.stringify(cart));
  renderCart();
}


/* CART TOAST */

function showCartToast(message) {
  let toast = document.getElementById("cartToast");

  if (!toast) {
    toast = document.createElement("div");
    toast.id = "cartToast";
    toast.className = "cart-toast";
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(window.cartToastTimer);

  window.cartToastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}


/* DISPLAY PRODUCTS */

function renderProducts(filter = "all") {
  if (!grid) return;

  const visible = products.filter(p =>
    filter === "all" || p.category === filter
  );

  grid.innerHTML = visible.map(p => `
    <article class="product-card">
      <div class="product-image">
        <span class="product-label">${p.label}</span>
        <img src="${p.image}" alt="${p.name}" loading="lazy">
      </div>

      <div class="product-info">
        <span class="product-category">${p.category.toUpperCase()}</span>
        <h3>${p.name}</h3>

        <div class="product-bottom">
          <span class="product-price">${money(p.price)}</span>
          <button class="buy-btn" data-add="${p.id}">
            ADD TO CART +
          </button>
        </div>
      </div>
    </article>
  `).join("");

  grid.querySelectorAll("[data-add]").forEach(btn => {
    btn.addEventListener("click", () => {
      addToCart(Number(btn.dataset.add));
    });
  });
}


/* ADD PRODUCT TO CART */

function addToCart(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;

  const found = cart.find(item => item.id === id);

  if (found) {
    found.quantity += 1;

    showCartToast(
      `${product.name} — Added +1 to cart (Qty: ${found.quantity})`
    );

  } else {
    cart.push({ id, quantity: 1 });

    showCartToast(
      `${product.name} — Added to cart successfully!`
    );
  }

  saveCart();

  const button = document.querySelector(
    `#productGrid [data-add="${id}"]`
  );

  if (button) {
    const old = button.textContent;
    button.textContent = "ADDED ✓";

    setTimeout(() => {
      button.textContent = old;
    }, 900);
  }
}


/* CHANGE PRODUCT QUANTITY */

function changeQuantity(id, delta) {
  const item = cart.find(x => x.id === id);

  if (!item) return;

  item.quantity += delta;

  if (item.quantity <= 0) {
    cart = cart.filter(x => x.id !== id);
  }

  saveCart();
}


/* REMOVE PRODUCT */

function removeFromCart(id) {
  const product = products.find(p => p.id === id);

  if (!product) return;

  if (!window.confirm(
    `Do you want to remove ${product.name} from your cart?`
  )) return;

  cart = cart.filter(x => x.id !== id);

  saveCart();

  showCartToast(`${product.name} removed from cart.`);
}


/* RENDER CART AND UPDATE HEADER COUNT */

function renderCart() {

  const count = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  // Update cart badge across all pages
  document.querySelectorAll(".nav-cart-count").forEach(el => {
    el.textContent = count;
  });

  // Also support existing cartCount ID
  document.querySelectorAll("#cartCount").forEach(el => {
    el.textContent = count;
  });

  const itemsEl = document.getElementById("cartItems");
  const totalEl = document.getElementById("cartTotal");
  const checkout = document.getElementById("checkoutButton");

  if (!itemsEl) return;

  if (!cart.length) {

    itemsEl.innerHTML = `
      <div class="empty-cart-state">

        <div class="empty-cart-art">
          <svg viewBox="0 0 220 170" role="img"
            aria-label="Empty shopping cart">

            <path d="M35 28h18l17 82h91l20-59H62"
              fill="none" stroke="#183b22" stroke-width="7"
              stroke-linecap="round" stroke-linejoin="round"/>

            <path d="M77 69h90l-10 31H83z" fill="#dff2cf"/>

            <circle cx="88" cy="132" r="10" fill="#183b22"/>
            <circle cx="153" cy="132" r="10" fill="#183b22"/>

            <path d="M105 20v22m-11-11h22"
              stroke="#83bd4e" stroke-width="6"
              stroke-linecap="round"/>

          </svg>
        </div>

        <h3>Your cart is feeling light!</h3>

        <p>
          You haven't added any products yet.
          Explore our collection and find something you love.
        </p>

        <a class="btn btn-green" href="products.html">
          Explore products ↗
        </a>

      </div>
    `;

    if (totalEl) totalEl.textContent = money(0);
    if (checkout) checkout.disabled = true;

    return;
  }

  let total = 0;

  itemsEl.innerHTML = cart.map(item => {

    const p = products.find(x => x.id === item.id);

    if (!p) return "";

    const subtotal = p.price * item.quantity;

    total += subtotal;

    return `
      <div class="cart-item">

        <div class="cart-item-main">
          <strong>${p.name}</strong>
          <small>${money(p.price)} each</small>
        </div>

        <div class="cart-item-actions">

          <button type="button"
            class="qty-btn"
            data-qty="${p.id}"
            data-delta="-1">−</button>

          <span>${item.quantity}</span>

          <button type="button"
            class="qty-btn"
            data-qty="${p.id}"
            data-delta="1">+</button>

          <strong class="cart-subtotal">
            ${money(subtotal)}
          </strong>

          <button type="button"
            class="remove-item"
            data-remove="${p.id}">
            Remove
          </button>

        </div>
      </div>
    `;

  }).join("");

  if (totalEl) totalEl.textContent = money(total);
  if (checkout) checkout.disabled = false;

  itemsEl.querySelectorAll("[data-qty]").forEach(btn => {
    btn.addEventListener("click", () => {
      changeQuantity(
        Number(btn.dataset.qty),
        Number(btn.dataset.delta)
      );
    });
  });

  itemsEl.querySelectorAll("[data-remove]").forEach(btn => {
    btn.addEventListener("click", () => {
      removeFromCart(Number(btn.dataset.remove));
    });
  });
}


/* PRODUCT FILTERS */

if (grid) {

  const params = new URLSearchParams(location.search);
  const initial = params.get("category");

  renderProducts(
    ["headphones", "earbuds", "watches"].includes(initial)
      ? initial
      : "all"
  );

  document.querySelectorAll(".filter").forEach(b => {

    b.addEventListener("click", () => {

      document.querySelector(".filter.active")
        ?.classList.remove("active");

      b.classList.add("active");

      renderProducts(b.dataset.filter);
    });

  });
}


/* ==========================================
   UPDATED CHECKOUT FORM
========================================== */

if (document.getElementById("checkoutForm")) {

  const checkoutForm = document.getElementById("checkoutForm");

  const fields = [
    "name",
    "phone",
    "altPhone",
    "address",
    "landmark",
    "city",
    "state",
    "pincode"
  ];

  // Restore saved customer details
  const savedDraft = JSON.parse(
    localStorage.getItem("gadgetVibesCheckoutDraft") || "null"
  );

  if (savedDraft) {

    fields.forEach(field => {

      if (checkoutForm.elements[field]) {
        checkoutForm.elements[field].value =
          savedDraft[field] || "";
      }

    });

  }

  // Submit checkout form
  checkoutForm.addEventListener("submit", e => {

    e.preventDefault();

    if (!cart.length) {
      showCartToast(
        "Your cart is empty. Add products before checkout."
      );
      return;
    }

    if (!checkoutForm.reportValidity()) return;

    const form = new FormData(checkoutForm);

    const draft = {};

    fields.forEach(field => {
      draft[field] = String(form.get(field) || "").trim();
    });

    // Validate primary phone number
    if (!/^[6-9]\d{9}$/.test(draft.phone)) {
      alert("Please enter a valid 10-digit phone number.");
      return;
    }

    // Validate alternative phone if provided
    if (
      draft.altPhone &&
      !/^[6-9]\d{9}$/.test(draft.altPhone)
    ) {
      alert("Please enter a valid alternative phone number.");
      return;
    }

    // Validate pincode
    if (!/^\d{6}$/.test(draft.pincode)) {
      alert("Please enter a valid 6-digit pincode.");
      return;
    }

    localStorage.setItem(
      "gadgetVibesCheckoutDraft",
      JSON.stringify(draft)
    );

    window.location.href = "order-review.html";

  });

}


/* ==========================================
   ORDER REVIEW PAGE
========================================== */

function renderOrderReview() {

  const itemsEl = document.getElementById("reviewItems");

  if (!itemsEl) return;

  const draft = JSON.parse(
    localStorage.getItem("gadgetVibesCheckoutDraft") || "null"
  );

  if (!cart.length || !draft) {
    window.location.href = "cart.html";
    return;
  }

  let total = 0;

  // Display ordered products
  itemsEl.innerHTML = cart.map(item => {

    const product = products.find(p => p.id === item.id);

    if (!product) return "";

    const subtotal = product.price * item.quantity;

    total += subtotal;

    return `
      <div class="review-item">

        <div>
          <strong>${product.name}</strong>
          <small>
            ${money(product.price)} × ${item.quantity}
          </small>
        </div>

        <strong>${money(subtotal)}</strong>

      </div>
    `;

  }).join("");


  // Display all customer details
  const reviewFields = {

    reviewName: draft.name,
    reviewPhone: draft.phone,

    reviewAltPhone:
      draft.altPhone || "Not provided",

    reviewAddress: draft.address,
    reviewLandmark: draft.landmark,
    reviewCity: draft.city,
    reviewState: draft.state,
    reviewPincode: draft.pincode

  };

  Object.entries(reviewFields).forEach(([id, value]) => {

    const element = document.getElementById(id);

    if (element) {
      element.textContent = value || "-";
    }

  });

  const reviewTotal = document.getElementById("reviewTotal");

  if (reviewTotal) {
    reviewTotal.textContent = money(total);
  }


  // CONFIRM ORDER AND OPEN WHATSAPP
  const confirmButton = document.getElementById("confirmOrderButton");

  if (confirmButton && !confirmButton.dataset.bound) {

    confirmButton.dataset.bound = "true";

    confirmButton.addEventListener("click", () => {

      if (!cart.length) {
        showCartToast("Your cart is empty.");
        return;
      }

      let orderTotal = 0;

      const lines = cart.map((item, index) => {

        const product = products.find(p => p.id === item.id);

        if (!product) return "";

        const subtotal = product.price * item.quantity;

        orderTotal += subtotal;

        return `${index + 1}. ${product.name}
Price: ${money(product.price)}
Quantity: ${item.quantity}
Subtotal: ${money(subtotal)}`;

      }).filter(Boolean);


      // Complete WhatsApp order message
      const message = `Hello Gadget Vibes! I have reviewed my order and confirm the following details.

ORDER DETAILS

${lines.join("\n\n")}

Grand Total: ${money(orderTotal)}

CUSTOMER DETAILS

Name: ${draft.name}
Phone Number: ${draft.phone}
Alternative Phone Number: ${draft.altPhone || "Not provided"}

DELIVERY ADDRESS

Address: ${draft.address}
Landmark: ${draft.landmark}
City: ${draft.city}
State: ${draft.state}
Pincode: ${draft.pincode}

Please confirm product availability and next steps.`;


      // Redirect to WhatsApp
      window.location.href =
        `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    });

  }

}


/* ==========================================
   INITIAL PAGE LOAD
========================================== */

renderCart();

renderOrderReview();


/* CONTACT FORM */

document.getElementById("contactForm")?.addEventListener("submit", e => {

  e.preventDefault();

  const f = new FormData(e.currentTarget);

  const msg = `Hello Gadget Vibes!

Name: ${f.get("name")}
Phone: ${f.get("phone")}
Enquiry: ${f.get("interest")}
Message: ${f.get("message")}`;

  window.open(
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,
    "_blank",
    "noopener,noreferrer"
  );

});


/* MOBILE MENU */

document.getElementById("menuToggle")?.addEventListener("click", () => {

  document.getElementById("nav")?.classList.toggle("open");

});


/* CURRENT YEAR */

const year = document.getElementById("year");

if (year) {
  year.textContent = new Date().getFullYear();
}
