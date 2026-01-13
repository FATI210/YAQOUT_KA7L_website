const USERS_KEY = "yk_users";
const SESSION_KEY = "yk_session";

function getUsers(){
  return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
}

function setUsers(users){
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function setSession(user){
  localStorage.setItem(SESSION_KEY, JSON.stringify(user));
}

function getSession(){
  return JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
}

function logout(){
  localStorage.removeItem(SESSION_KEY);
  location.reload();
}

document.addEventListener("DOMContentLoaded", () => {
  const page = document.body.dataset.auth;
  const msg = document.getElementById("msg");
  const session = getSession();

  /* =========================
   LOGIN
========================= */
const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = this.email.value.trim();
    if (!email) return;

    // save user session
    localStorage.setItem("yk_user", email);

    // redirect
    window.location.href = "index.html";
  });
}

/* =========================
   REGISTER
========================= */
const registerForm = document.getElementById("registerForm");

if (registerForm) {
  registerForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = this.email.value.trim();
    if (!email) return;

    localStorage.setItem("yk_user", email);
    window.location.href = "index.html";
  });
}

});
