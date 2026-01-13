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

  /* REGISTER */
  if(page === "register"){
    const form = document.getElementById("registerForm");

    form.onsubmit = e => {
      e.preventDefault();

      const name = form.name.value.trim();
      const email = form.email.value.trim().toLowerCase();
      const pass = form.password.value;

      if(!name || !email || pass.length < 6){
        msg.innerHTML = "Invalid data";
        return;
      }

      const users = getUsers();
      if(users.find(u=>u.email === email)){
        msg.innerHTML = "Email already exists";
        return;
      }

      const user = { name, email, pass };
      users.push(user);
      setUsers(users);
      setSession(user);

      location.href = "index.html";
    };
  }

  /* LOGIN */
  if(page === "login"){
    const form = document.getElementById("loginForm");

    if(session){
      form.style.display = "none";
      msg.innerHTML = `
        <div class="login-status">
          Logged in as <b>${session.name}</b><br><br>
          <button class="btn ghost" id="logoutBtn">Logout</button>
        </div>
      `;
      document.getElementById("logoutBtn").onclick = logout;
      return;
    }

    form.onsubmit = e => {
      e.preventDefault();

      const email = form.email.value.trim().toLowerCase();
      const pass = form.password.value;

      const user = getUsers().find(u => u.email === email && u.pass === pass);
      if(!user){
        msg.innerHTML = "Wrong email or password";
        return;
      }

      setSession(user);
      location.href = "index.html";
    };
  }
});
