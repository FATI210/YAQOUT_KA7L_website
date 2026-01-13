(function () {

  // Hamburger
  const menu = document.getElementById("menu");
  const btn = document.getElementById("hamburger");
  if (btn && menu) {
    btn.addEventListener("click", () => menu.classList.toggle("open"));
  }

  // Year
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Cart count
  const countEl = document.getElementById("cartCount");
  if (countEl) {
    const cart = JSON.parse(localStorage.getItem("yk_cart") || "[]");
    countEl.textContent = cart.reduce((s, i) => s + (i.qty || 1), 0);
  }

  // 🔥 ACCOUNT NAME IN HEADER
  const session = JSON.parse(localStorage.getItem("yk_session") || "null");
  const users = JSON.parse(localStorage.getItem("yk_users") || "[]");

  const accountLink = document.querySelector('.menu a[href="login.html"]');

  if (session && accountLink) {
    const user = users.find(u => u.email === session.email);
    if (user) {
      accountLink.textContent = user.name;
      accountLink.href = "login.html";
    }
  }

})();
