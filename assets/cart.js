function getCart(){
  return JSON.parse(localStorage.getItem('yk_cart') || '[]');
}
function setCart(cart){
  localStorage.setItem('yk_cart', JSON.stringify(cart));
}

function addToCart(item){
  const cart = getCart();
  const key = `${item.id}__${item.size}__${item.color}`;
  const existing = cart.find(x => x.key === key);
  if(existing) existing.qty += item.qty;
  else cart.push({ ...item, key });
  setCart(cart);
}

function removeFromCart(key){
  setCart(getCart().filter(x => x.key !== key));
}

function updateQty(key, qty){
  const cart = getCart();
  const it = cart.find(x => x.key === key);
  if(!it) return;
  it.qty = Math.max(1, parseInt(qty || "1", 10));
  setCart(cart);
}

function renderCart(){
  const wrap = document.getElementById('cartWrap');
  const totalEl = document.getElementById('cartTotal');
  if(!wrap) return;

  const cart = getCart();

  if(cart.length === 0){
    wrap.innerHTML = `<div class="alert">Your shipping bag is empty.</div>`;
    if(totalEl) totalEl.textContent = "0 TL";
    return;
  }

  const rows = cart.map(item => {
    const line = item.price * item.qty;
    return `
      <div class="cart-row">
        <img src="${item.img}" class="cart-thumb">

        <div class="cart-info">
          <div class="cart-title">${item.name}</div>
          <div class="cart-meta">${item.color} • Size ${item.size}</div>
        </div>

        <div class="cart-price">${item.price} TL</div>

        <input class="cart-qty" type="number" min="1" value="${item.qty}" data-qty="${item.key}">

        <div class="cart-total">${line} TL</div>

        <button class="cart-remove" data-remove="${item.key}">✕</button>
      </div>
    `;
  }).join("");

  wrap.innerHTML = `
    <div class="cart-head">
      <div></div>
      <div>Item</div>
      <div>Price</div>
      <div>Qty</div>
      <div>Line Total</div>
      <div></div>
    </div>
    ${rows}
  `;

  const total = cart.reduce((s,i)=>s+i.price*i.qty,0);
  if(totalEl) totalEl.textContent = total + " TL";

  wrap.querySelectorAll('[data-remove]').forEach(b=>{
    b.onclick=()=>{removeFromCart(b.dataset.remove);location.reload();}
  });

  wrap.querySelectorAll('[data-qty]').forEach(i=>{
    i.onchange=()=>{updateQty(i.dataset.qty,i.value);location.reload();}
  });
}

document.addEventListener('DOMContentLoaded', renderCart);
