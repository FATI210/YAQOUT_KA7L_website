(function(){
  const menu = document.getElementById('menu');
  const btn = document.getElementById('hamburger');
  if(btn && menu){
    btn.addEventListener('click', ()=> menu.classList.toggle('open'));
  }

  const year = document.getElementById('year');
  if(year) year.textContent = new Date().getFullYear();

  const countEl = document.getElementById('cartCount');
  if(countEl){
    const cart = JSON.parse(localStorage.getItem('yk_cart') || '[]');
    const count = cart.reduce((sum,i)=> sum + (i.qty||1), 0);
    countEl.textContent = String(count);
  }
})();
function ykMoney(value, currency = "TL") {
  return `${value}${currency}`;
}
