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
  const accountLink = document.getElementById("accountLink");
const user = localStorage.getItem("yk_user");

if (accountLink && user) {
  accountLink.textContent = user.charAt(0).toUpperCase();
  accountLink.href = "#";

  accountLink.addEventListener("click", () => {
    if (confirm("Logout?")) {
      localStorage.removeItem("yk_user");
      window.location.reload();
    }
  });
}


})();
