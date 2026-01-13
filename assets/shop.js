function bindAddButtons(kind) {
  const grid = document.getElementById("productGrid");
  if (!grid) return;

  grid.addEventListener("click", e => {
    const btn = e.target.closest("[data-add]");
    if (!btn) return;

    const card = btn.closest(".card");
    const id = btn.dataset.add;
    const product = YK_PRODUCTS[kind].find(p => p.id === id);

    const size = card.querySelector(`[data-size="${id}"]`).value;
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
    setTimeout(() => (btn.textContent = "Add to Bag"), 900);
  });
}

function renderProducts(kind) {
  const grid = document.getElementById("productGrid");
  const items = YK_PRODUCTS[kind];

  grid.innerHTML = items.map(p => `
    <article class="card">
      <div class="thumb slider" data-id="${p.id}">
        <img src="${p.images[p.colors[0]][0]}" alt="${p.name}">
        ${p.images[p.colors[0]].length > 1 ? `
          <button class="prev">‹</button>
          <button class="next">›</button>
        ` : ""}
      </div>

      <div class="body">
        <h3>${p.name}</h3>
        <div class="price">${p.price} ${p.currency}</div>
        <div class="sub">${p.short || ""}</div>

        <div class="colors">
          ${p.colors.map((c,i)=>`
            <button class="color-btn ${i===0?'active':''}" data-color="${c}">${c}</button>
          `).join("")}
        </div>

        <input type="hidden" class="selected-color" value="${p.colors[0]}">

        <select class="select" data-size="${p.id}">
          ${p.sizes.map(s=>`<option>${s}</option>`).join("")}
        </select>

        <button class="btn primary" data-add="${p.id}">Add to Bag</button>
      </div>
    </article>
  `).join("");

  setupCards(items);
}

function setupCards(items) {
  document.querySelectorAll(".card").forEach(card => {
    const id = card.querySelector(".slider").dataset.id;
    const product = items.find(p => p.id === id);
    const img = card.querySelector(".slider img");
    const hiddenColor = card.querySelector(".selected-color");

    let index = 0;

    // Color buttons
    card.querySelectorAll(".color-btn").forEach(btn => {
      btn.onclick = () => {
        const color = btn.dataset.color;
        hiddenColor.value = color;
        index = 0;

        img.style.opacity = "0";
        setTimeout(() => {
          img.src = product.images[color][0];
          img.style.opacity = "1";
        }, 120);

        card.querySelectorAll(".color-btn").forEach(b=>b.classList.remove("active"));
        btn.classList.add("active");
      };
    });

    // Slider arrows
    const next = card.querySelector(".next");
    const prev = card.querySelector(".prev");

    if(next){
      next.onclick = e => {
        e.stopPropagation();
        const color = hiddenColor.value;
        index = (index + 1) % product.images[color].length;
        img.src = product.images[color][index];
      };
    }

    if(prev){
      prev.onclick = e => {
        e.stopPropagation();
        const color = hiddenColor.value;
        index = (index - 1 + product.images[color].length) % product.images[color].length;
        img.src = product.images[color][index];
      };
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const kind = document.body.dataset.kind;
  if (kind) {
    renderProducts(kind);
    bindAddButtons(kind);
  }
});
