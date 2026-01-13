(function(){

  /* -------------------------
     Mobile menu
  ------------------------- */
  const menu = document.getElementById('menu');
  const btn = document.getElementById('hamburger');
  if(btn && menu){
    btn.addEventListener('click', ()=> menu.classList.toggle('open'));
  }

  /* -------------------------
     Footer year
  ------------------------- */
  const year = document.getElementById('year');
  if(year) year.textContent = new Date().getFullYear();

  /* -------------------------
     Cart badge
  ------------------------- */
  const countEl = document.getElementById('cartCount');
  if(countEl){
    const cart = JSON.parse(localStorage.getItem('yk_cart') || '[]');
    const count = cart.reduce((sum,i)=> sum + (i.qty||1), 0);
    countEl.textContent = String(count);
  }

  /* -------------------------
     Account name in header
  ------------------------- */
  const user = JSON.parse(localStorage.getItem("yk_session"));
  const accountLink = document.getElementById("accountLink");

  if(user && accountLink){
    accountLink.textContent = user.name;
    accountLink.href = "login.html";   // profile page later
  }

})();
function ykMoney(value, currency = "TL") {
  return `${value}${currency}`;
}
