function getCart(){ return JSON.parse(localStorage.getItem('yk_cart') || '[]'); }
function setCart(cart){ localStorage.setItem('yk_cart', JSON.stringify(cart)); }

function addToCart(item){
  const cart = getCart();
 const key = `${item.id}__${item.size}__${item.color}`;

  const existing = cart.find(x => x.key === key);
  if(existing) existing.qty += item.qty;
  else cart.push({ ...item, key });
  setCart(cart);
}

function removeFromCart(key){ setCart(getCart().filter(x => x.key !== key)); }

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
    wrap.innerHTML = `<div class="alert">Your shipping bag is empty. Go to <a href="hoodies.html"><b>Hoodies</b></a> or <a href="tshirts.html"><b>T‑Shirts</b></a> to add items.</div>`;
    if(totalEl) totalEl.textContent = "0TL";
    return;
  }

  const rows = cart.map(item => {
    const line = item.price * item.qty;
    return `
      <tr>
        <td>
          <div style="display:flex;align-items:center;gap:12px">
            <div class="thumb-mini"><img src="${item.img}" alt="${item.name}"></div>
            <div>
              <div style="font-weight:700">${item.name}</div>
              <div class="small">Size: <b>${item.size}</b></div>
            </div>
          </div>
        </td>
        <td>${ykMoney(item.price, item.currency)}</td>
        <td><input class="input qty" type="number" min="1" value="${item.qty}" data-qty="${item.key}"></td>
        <td class="right"><b>${ykMoney(line, item.currency)}</b></td>
        <td class="right"><button class="btn ghost" data-remove="${item.key}">Remove</button></td>
      </tr>
    `;
  }).join("");

  wrap.innerHTML = `
    <table class="table">
      <thead>
        <tr>
          <th>Item</th><th>Price</th><th>Qty</th><th class="right">Line Total</th><th class="right">Action</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
  `;

  const total = cart.reduce((sum,i)=> sum + i.price * i.qty, 0);
  if(totalEl) totalEl.textContent = ykMoney(total, cart[0].currency || "TL");

  wrap.querySelectorAll('[data-remove]').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      removeFromCart(btn.getAttribute('data-remove'));
      location.reload();
    });
  });

  wrap.querySelectorAll('[data-qty]').forEach(inp=>{
    inp.addEventListener('change', ()=>{
      updateQty(inp.getAttribute('data-qty'), inp.value);
      location.reload();
    });
  });
}

document.addEventListener('DOMContentLoaded', renderCart);
