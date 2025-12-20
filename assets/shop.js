function bindAddButtons(kind){
  const grid = document.getElementById('productGrid');
  if(!grid) return;

  grid.addEventListener('click', (e)=>{
    const btn = e.target.closest('[data-add]');
    if(!btn) return;

    const id = btn.getAttribute('data-add');
    const product = (YK_PRODUCTS[kind] || []).find(p=>p.id===id);
    if(!product) return;

    const sizeSel = document.querySelector(`select[data-size="${id}"]`);
    const size = (sizeSel && sizeSel.value) ? sizeSel.value : "M";

    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      currency: product.currency,
      img: product.img,
      size,
      qty: 1
    });

    btn.textContent = "Added ✓";
    setTimeout(()=> btn.textContent="Add to Bag", 900);

    const countEl = document.getElementById('cartCount');
    if(countEl){
      const cart = JSON.parse(localStorage.getItem('yk_cart') || '[]');
      countEl.textContent = String(cart.reduce((s,i)=> s+(i.qty||1), 0));
    }
  });
}

function renderProducts(kind){
  const grid = document.getElementById('productGrid');
  if(!grid) return;

  const items = YK_PRODUCTS[kind] || [];
  grid.innerHTML = items.map(p => `
    <article class="card">
      <div class="thumb"><img src="${p.img}" alt="${p.name}"></div>
      <div class="body">
        <div class="title">
          <h3>${p.name}</h3>
          <div class="price">${ykMoney(p.price, p.currency)}</div>
        </div>
        <div class="meta">${p.tag || ""}</div>
        <div class="row">
          <select class="select" data-size="${p.id}" aria-label="Select size">
            ${YK_SIZES.map(s=>`<option value="${s}">${s}</option>`).join("")}
          </select>
          <button class="btn primary" data-add="${p.id}">Add to Bag</button>
        </div>
        <div class="small">Sizes: S → 3XL</div>
      </div>
    </article>
  `).join("");
}

document.addEventListener('DOMContentLoaded', ()=>{
  const kind = document.body.getAttribute('data-kind');
  if(kind){
    renderProducts(kind);
    bindAddButtons(kind);
  }
});
