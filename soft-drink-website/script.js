const CATALOG = [
  // Featured / Shop items
  {
    id: 1,
    section: "featured",
    title: "SUNSET CITRUS PACK",
    tagline: "Bright orange & lime fizz",
    swatchBg: "#FFE0B2",
    swatchCode: "POP",
    swatchSub: "330ML CAN",
    specs: ["Crisp citrus sparkle", "Chilled single or 6-pack", "UGX 4,000 per can"],
    price: 4000
  },
  {
    id: 2,
    section: "featured",
    title: "TROPICAL MANGO BLEND",
    tagline: "Smooth fruit refreshment",
    swatchBg: "#FFF3A6",
    swatchCode: "SIP",
    swatchSub: "350ML BOTTLE",
    specs: ["Sweet mango & pineapple", "Served cold", "UGX 4,500 per bottle"],
    price: 4500
  },
  {
    id: 3,
    section: "featured",
    title: "STUDY & PARTY DUO",
    tagline: "Mix of classic cola & berry",
    swatchBg: "#FFD1D1",
    swatchCode: "COMBO",
    swatchSub: "2 BOTTLES",
    specs: ["Coca-Cola + Fanta Berry", "Great for sharing", "UGX 7,500 combo"],
    price: 7500
  },

  // Sodas (8 items in 4x2 grid)
  {
    id: 101,
    section: "sodas",
    title: "FANTA ORANGE",
    tagline: "Bold citrus burst",
    swatchBg: "#FFE0B2",
    swatchCode: "ORANGE",
    swatchSub: "330ML",
    specs: ["Sweet orange taste", "Lively carbonation", "UGX 4,000"],
    price: 4000
  },
  {
    id: 102,
    section: "sodas",
    title: "COCA-COLA ORIGINAL",
    tagline: "Classic dark cola",
    swatchBg: "#FFCDD2",
    swatchCode: "COLA",
    swatchSub: "330ML",
    specs: ["Balanced spice & fizz", "Pairs with snacks", "UGX 4,000"],
    price: 4000
  },
  {
    id: 103,
    section: "sodas",
    title: "SPRITE ORIGINAL",
    tagline: "Clean lemon-lime snap",
    swatchBg: "#DCEDC8",
    swatchCode: "SPRITE",
    swatchSub: "330ML",
    specs: ["Crisp lemon & lime", "Caffeine-free", "UGX 4,000"],
    price: 4000
  },
  {
    id: 104,
    section: "sodas",
    title: "MOUNTAIN DEW BAJA",
    tagline: "Tropical lime kick",
    swatchBg: "#B2DFDB",
    swatchCode: "BAJA",
    swatchSub: "330ML",
    specs: ["Tangy tropical citrus", "Extra chill factor", "UGX 4,000"],
    price: 4000
  },
  {
    id: 105,
    section: "sodas",
    title: "FANTA STRAWBERRY",
    tagline: "Sweet berry pop",
    swatchBg: "#F8BBD0",
    swatchCode: "BERRY",
    swatchSub: "330ML",
    specs: ["Ripe berry aroma", "Smooth sweet finish", "UGX 4,500"],
    price: 4500
  },
  {
    id: 106,
    section: "sodas",
    title: "COCA-COLA CHERRY",
    tagline: "Cola with cherry twist",
    swatchBg: "#F48FB1",
    swatchCode: "CHERRY",
    swatchSub: "330ML",
    specs: ["Classic cola base", "Hint of sweet cherry", "UGX 4,000"],
    price: 4000
  },
  {
    id: 107,
    section: "sodas",
    title: "GRAPE SPLASH",
    tagline: "Rich purple grape fizz",
    swatchBg: "#E1BEE7",
    swatchCode: "GRAPE",
    swatchSub: "330ML",
    specs: ["Concord grape flavor", "Fun party pick", "UGX 3,000"],
    price: 3000
  },
  {
    id: 108,
    section: "sodas",
    title: "SPRITE BLUEBERRY",
    tagline: "Cool berry & citrus",
    swatchBg: "#B3E5FC",
    swatchCode: "BLUE",
    swatchSub: "330ML",
    specs: ["Light blueberry note", "Crisp finish", "UGX 4,200"],
    price: 4200
  },

  // Juices (4 items)
  {
    id: 201,
    section: "juices",
    title: "TROPICAL MANGO NECTAR",
    tagline: "Rich & sunny",
    swatchBg: "#FFE082",
    swatchCode: "MANGO",
    swatchSub: "350ML",
    specs: ["Sweet local mango", "Thick smooth pour", "UGX 4,500"],
    price: 4500
  },
  {
    id: 202,
    section: "juices",
    title: "PINEAPPLE SUNRISE",
    tagline: "Crisp & tangy",
    swatchBg: "#FFF59D",
    swatchCode: "PINEAPPLE",
    swatchSub: "350ML",
    specs: ["Bright pineapple note", "Great over ice", "UGX 4,500"],
    price: 4500
  },
  {
    id: 203,
    section: "juices",
    title: "PASSION CITRUS MIX",
    tagline: "Zesty afternoon pick",
    swatchBg: "#FFCC80",
    swatchCode: "PASSION",
    swatchSub: "350ML",
    specs: ["Tart passion fruit", "Balanced sweetness", "UGX 4,500"],
    price: 4500
  },
  {
    id: 204,
    section: "juices",
    title: "BERRY GUAVA BLEND",
    tagline: "Fruity & light",
    swatchBg: "#FFCDD2",
    swatchCode: "GUAVA",
    swatchSub: "350ML",
    specs: ["Berry & guava mix", "Easy everyday sip", "UGX 4,500"],
    price: 4500
  },

  // Energy & Hydration (8 items)
  {
    id: 301,
    section: "energy",
    title: "SPARKLING SPRING WATER",
    tagline: "Clean & crisp",
    swatchBg: "#E0F7FA",
    swatchCode: "SPARKLE",
    swatchSub: "500ML",
    specs: ["Zero sugar", "Fine bubbles", "UGX 2,500"],
    price: 2500
  },
  {
    id: 302,
    section: "energy",
    title: "STILL MINERAL WATER",
    tagline: "Everyday hydration",
    swatchBg: "#E1F5FE",
    swatchCode: "STILL",
    swatchSub: "500ML",
    specs: ["Pure & neutral", "Study desk staple", "UGX 2,000"],
    price: 2000
  },
  {
    id: 303,
    section: "energy",
    title: "CITRUS ELECTROLYTE",
    tagline: "After-walk refresher",
    swatchBg: "#C8E6C9",
    swatchCode: "ELECTRO",
    swatchSub: "500ML",
    specs: ["Lemon-lime balance", "Light & refreshing", "UGX 4,500"],
    price: 4500
  },
  {
    id: 304,
    section: "energy",
    title: "TROPICAL BOOST CAN",
    tagline: "Late-session lift",
    swatchBg: "#FFE0B2",
    swatchCode: "BOOST",
    swatchSub: "250ML",
    specs: ["Fruity energy note", "Compact slim can", "UGX 5,000"],
    price: 5000
  },
  {
    id: 305,
    section: "energy",
    title: "MINT LIME COOLER",
    tagline: "Cool & sharp",
    swatchBg: "#B2DFDB",
    swatchCode: "MINT",
    swatchSub: "330ML",
    specs: ["Garden mint & lime", "Chills fast", "UGX 4,000"],
    price: 4000
  },
  {
    id: 306,
    section: "energy",
    title: "BERRY HYDRATE",
    tagline: "Light fruit water",
    swatchBg: "#F8BBD0",
    swatchCode: "HYDRATE",
    swatchSub: "500ML",
    specs: ["Subtle berry taste", "Easy daily drink", "UGX 3,500"],
    price: 3500
  },
  {
    id: 307,
    section: "energy",
    title: "GINGER CITRUS TONIC",
    tagline: "Warm & fizzy",
    swatchBg: "#FFE082",
    swatchCode: "GINGER",
    swatchSub: "330ML",
    specs: ["Mild ginger bite", "Citrus finish", "UGX 4,200"],
    price: 4200
  },
  {
    id: 308,
    section: "energy",
    title: "OCEAN BERRY FIZZ",
    tagline: "Crisp & cool",
    swatchBg: "#B3E5FC",
    swatchCode: "OCEAN",
    swatchSub: "330ML",
    specs: ["Chilled berry sparkle", "Great with ice", "UGX 4,000"],
    price: 4000
  },

  // Accessories (8 items)
  {
    id: 401,
    section: "accessories",
    title: "INSULATED DRINK COOLER",
    tagline: "Keeps bottles cold",
    swatchBg: "#CFD8DC",
    swatchCode: "COOLER",
    swatchSub: "12-CAN SIZE",
    specs: ["Thick thermal lining", "Carry handle", "UGX 45,000"],
    price: 45000
  },
  {
    id: 402,
    section: "accessories",
    title: "24-BOTTLE PARTY CRATE",
    tagline: "Built for gatherings",
    swatchBg: "#FFCCBC",
    swatchCode: "CRATE",
    swatchSub: "24 SLOTS",
    specs: ["Sturdy stackable frame", "Easy event transport", "UGX 88,000"],
    price: 88000
  },
  {
    id: 403,
    section: "accessories",
    title: "METRO TUMBLER CUP",
    tagline: "Wide rim for ice",
    swatchBg: "#ECEFF1",
    swatchCode: "CUP",
    swatchSub: "450ML",
    specs: ["Clear heavy glass", "Fits car & desk holders", "UGX 12,000"],
    price: 12000
  },
  {
    id: 404,
    section: "accessories",
    title: "STEEL STRAWS (4-PACK)",
    tagline: "Reusable & clean",
    swatchBg: "#E0E0E0",
    swatchCode: "STRAWS",
    swatchSub: "4 + BRUSH",
    specs: ["Food-grade stainless", "Cleaning brush included", "UGX 10,000"],
    price: 10000
  },
  {
    id: 405,
    section: "accessories",
    title: "ICE BUCKET & TONGS",
    tagline: "Table-ready chill",
    swatchBg: "#CFD8DC",
    swatchCode: "ICE",
    swatchSub: "3L BUCKET",
    specs: ["Keeps ice longer", "Includes serving tongs", "UGX 28,000"],
    price: 28000
  },
  {
    id: 406,
    section: "accessories",
    title: "SILICONE COASTERS (6)",
    tagline: "Protects tables",
    swatchBg: "#FFE0B2",
    swatchCode: "COASTERS",
    swatchSub: "6 PACK",
    specs: ["Non-slip grip", "Catches bottle sweat", "UGX 14,000"],
    price: 14000
  },
  {
    id: 407,
    section: "accessories",
    title: "BOTTLE OPENER KEYRING",
    tagline: "Pocket handy",
    swatchBg: "#D7CCC8",
    swatchCode: "OPENER",
    swatchSub: "METAL",
    specs: ["Compact key clip", "Solid metal lever", "UGX 6,000"],
    price: 6000
  },
  {
    id: 408,
    section: "accessories",
    title: "PARTY SERVING TRAY",
    tagline: "Carry several drinks",
    swatchBg: "#F5F5F5",
    swatchCode: "TRAY",
    swatchSub: "NON-SLIP",
    specs: ["Raised side lip", "Easy table service", "UGX 22,000"],
    price: 22000
  }
];

const EXP_ORDER = ["photography", "health", "switch", "events"];
let cart = JSON.parse(localStorage.getItem("metroPopSipCart")) || [];

function formatUGX(amount) {
  return "UGX " + Number(amount).toLocaleString("en-US");
}

function renderCardGrid(containerId, items) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = items
    .map(
      (item) => `
      <article class="metro-product-card">
        <div>
          <div class="product-swatch" style="background-color:${item.swatchBg};">
            <span>${item.swatchCode}</span>
            <small>${item.swatchSub}</small>
          </div>
          <h3 class="metro-product-title">${item.title}</h3>
          <p class="metro-product-tagline">${item.tagline}</p>
          <ul class="metro-product-specs">
            ${item.specs.map((s) => `<li>${s}</li>`).join("")}
          </ul>
        </div>
        <div class="metro-product-footer">
          <span class="price-tag">${formatUGX(item.price)}</span>
          <button type="button" class="metro-orange-btn small-btn" onclick="addToCart(${item.id})">Add to Cart</button>
        </div>
      </article>
    `
    )
    .join("");
}

function initCatalogs() {
  renderCardGrid("shopFeaturedGrid", CATALOG.filter((i) => i.section === "featured"));
  renderCardGrid("sodasGrid", CATALOG.filter((i) => i.section === "sodas"));
  renderCardGrid("juicesGrid", CATALOG.filter((i) => i.section === "juices"));
  renderCardGrid("energyGrid", CATALOG.filter((i) => i.section === "energy"));
  renderCardGrid("accessoriesGrid", CATALOG.filter((i) => i.section === "accessories"));
}

function toggleTopBar(forceState) {
  const bar = document.getElementById("topAppBar");
  if (!bar) return;
  if (typeof forceState === "boolean") {
    bar.classList.toggle("open", forceState);
  } else {
    bar.classList.toggle("open");
  }
}

document.addEventListener("contextmenu", (event) => {
  event.preventDefault();
  toggleTopBar();
});

function showView(viewName, expSubTabOrBtn) {
  document.querySelectorAll(".metro-view").forEach((sec) => sec.classList.remove("active"));
  const target = document.getElementById("view-" + viewName);
  if (target) {
    target.classList.add("active");
    const code = target.getAttribute("data-code") || "000 001";
    const counter = document.getElementById("viewCounter");
    if (counter) counter.textContent = code;
  }

  document.querySelectorAll(".appbar-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-view") === viewName);
  });

  if (viewName === "experience" && typeof expSubTabOrBtn === "string") {
    const tabBtn = document.querySelector(`.exp-tab[data-exp="${expSubTabOrBtn}"]`);
    setExperienceTab(expSubTabOrBtn, tabBtn);
  }

  if (viewName === "cart") {
    renderCart();
  }

  toggleTopBar(false);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function setExperienceTab(tabKey, btnEl) {
  document.querySelectorAll(".exp-tab").forEach((t) => t.classList.remove("active"));
  if (btnEl) btnEl.classList.add("active");

  document.querySelectorAll(".exp-panel").forEach((p) => p.classList.remove("active"));
  const panel = document.getElementById("exp-" + tabKey);
  if (panel) panel.classList.add("active");
}

function cycleExperienceTab() {
  const activeTab = document.querySelector(".exp-tab.active");
  const currentKey = activeTab ? activeTab.getAttribute("data-exp") : "photography";
  const nextIndex = (EXP_ORDER.indexOf(currentKey) + 1) % EXP_ORDER.length;
  const nextKey = EXP_ORDER[nextIndex];
  const nextBtn = document.querySelector(`.exp-tab[data-exp="${nextKey}"]`);
  setExperienceTab(nextKey, nextBtn);
}

function saveCart() {
  localStorage.setItem("metroPopSipCart", JSON.stringify(cart));
  updateCartBadge();
}

function updateCartBadge() {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const badge = document.getElementById("cartCount");
  if (badge) badge.textContent = totalQty;
}

function addToCart(itemId) {
  const found = CATALOG.find((i) => i.id === itemId);
  if (!found) return;

  const existing = cart.find((c) => c.id === itemId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: found.id, title: found.title, price: found.price, qty: 1 });
  }
  saveCart();
  renderCart();
}

function addToCartByName(titleText) {
  const found = CATALOG.find((i) => i.title.toLowerCase() === titleText.toLowerCase());
  if (found) addToCart(found.id);
}

function changeQty(itemId, delta) {
  const target = cart.find((c) => c.id === itemId);
  if (!target) return;
  target.qty += delta;
  if (target.qty <= 0) {
    cart = cart.filter((c) => c.id !== itemId);
  }
  saveCart();
  renderCart();
}

function renderCart() {
  const list = document.getElementById("cartItemsList");
  const totalEl = document.getElementById("cartTotalDisplay");
  if (!list || !totalEl) return;

  if (cart.length === 0) {
    list.innerHTML = `<p class="cart-row-sub">Your cart is empty. Pick a drink or accessory from any catalog view.</p>`;
    totalEl.textContent = formatUGX(0);
    return;
  }

  list.innerHTML = cart
    .map(
      (item) => `
      <div class="cart-row">
        <div>
          <div class="cart-row-title">${item.title}</div>
          <div class="cart-row-sub">${formatUGX(item.price)} each</div>
        </div>
        <div class="qty-group">
          <button type="button" class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
          <span>${item.qty}</span>
          <button type="button" class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
        </div>
        <strong>${formatUGX(item.price * item.qty)}</strong>
      </div>
    `
    )
    .join("");

  const grandTotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  totalEl.textContent = formatUGX(grandTotal);
}

function submitOrder(event) {
  event.preventDefault();
  const statusEl = document.getElementById("orderStatusMsg");
  if (cart.length === 0) {
    if (statusEl) statusEl.textContent = "Add at least one item before placing an order.";
    return;
  }

  const name = document.getElementById("custName").value.trim();
  const area = document.getElementById("custLocation").value.trim();
  const method = document.getElementById("custPayment").value;
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  cart = [];
  saveCart();
  renderCart();
  document.getElementById("checkoutForm").reset();

  if (statusEl) {
    statusEl.textContent = `Order recorded for ${name} (${area}) — ${formatUGX(total)} via ${method}.`;
  }
}

initCatalogs();
updateCartBadge();
renderCart();