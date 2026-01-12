function bindAddButtons(kind) {
  const grid = document.getElementById("productGrid");
  if (!grid) return;

  grid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-add]");
    if (!btn) return;

    const card = btn.closest(".card");
    const id = btn.getAttribute("data-add");
    const product = (YK_PRODUCTS[kind] || []).find(p => p.id === id);
    if (!product) return;

    const sizeSel = card.querySelector(`select[data-size="${id}"]`);
    const size = sizeSel ? sizeSel.value : "M";

    const color = card.querySelector(".selected-color").value;

    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      currency: product.currency,
      img: product.images[color][0],
      size,
      color,
      qty: 1
    });

    btn.textContent = "Added ✓";
    setTimeout(() => btn.textContent = "Add to Bag", 900);

    const countEl = document.getElementById("cartCount");
    if (countEl) {
      const cart = JSON.parse(localStorage.getItem("yk_cart") || "[]");
      countEl.textContent = cart.reduce((s, i) => s + (i.qty || 1), 0);
    }
  });
}

function renderProducts(kind) {
  const grid = document.getElementById("productGrid");
  if (!grid) return;

  const items = YK_PRODUCTS[kind] || [];

  grid.innerHTML = items.map(p => `
    <article class="card">
      <div class="thumb slider" data-id="${p.id}">
        <img src="${p.images[p.colors[0]][0]}" alt="${p.name}">
        <button class="prev">‹</button>
        <button class="next">›</button>
      </div>

      <div class="body">
        <h3>${p.name}</h3>

        <div class="meta">
          <div class="price">${p.price} ${p.currency}</div>
          <div class="tag">${p.tag || ""}</div>
        </div>

        <div class="sub">${p.description || ""}</div>

        <div class="colors">
          ${p.colors.map((c,i)=>`
            <button class="color-btn ${i===0?"active":""}" data-id="${p.id}" data-color="${c}">
              ${c}
            </button>
          `).join("")}
        </div>

        <input type="hidden" class="selected-color" value="${p.colors[0]}">

        <select class="select" data-size="${p.id}">
          ${p.sizes.map(s => `<option>${s}</option>`).join("")}
        </select>

        <button class="btn primary" data-add="${p.id}">Add to Bag</button>
      </div>
    </article>
  `).join("");

  // Slider
  document.querySelectorAll(".slider").forEach(slider => {
    const id = slider.dataset.id;
    const product = items.find(p => p.id === id);
    const card = slider.closest(".card");
    const img = slider.querySelector("img");
    let index = 0;

    function getColor(){
      return card.querySelector(".selected-color").value;
    }

    function update(){
      const color = getColor();
      img.src = product.images[color][index];
    }

    slider.querySelector(".next").addEventListener("click", e=>{
      e.stopPropagation();
      const color = getColor();
      index = (index + 1) % product.images[color].length;
      update();
    });

    slider.querySelector(".prev").addEventListener("click", e=>{
      e.stopPropagation();
      const color = getColor();
      index = (index - 1 + product.images[color].length) % product.images[color].length;
      update();
    });
  });
}

// Color switching
document.addEventListener("click", e=>{
  const btn = e.target.closest(".color-btn");
  if(!btn) return;

  const id = btn.dataset.id;
  const color = btn.dataset.color;
  const card = btn.closest(".card");
  const product = YK_PRODUCTS.hoodies.find(p=>p.id===id);

  card.querySelector(".selected-color").value = color;

  card.querySelectorAll(".color-btn").forEach(b=>b.classList.remove("active"));
  btn.classList.add("active");

  card.querySelector(".slider img").src = product.images[color][0];
});

document.addEventListener("DOMContentLoaded", () => {
  const kind = document.body.getAttribute("data-kind");
  if (kind) {
    renderProducts(kind);
    bindAddButtons(kind);
  }
});
