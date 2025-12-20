function getUsers(){ return JSON.parse(localStorage.getItem('yk_users') || '[]'); }
function setUsers(users){ localStorage.setItem('yk_users', JSON.stringify(users)); }
function setSession(email){ localStorage.setItem('yk_session', JSON.stringify({ email, at: Date.now() })); }
function getSession(){ return JSON.parse(localStorage.getItem('yk_session') || 'null'); }
function clearSession(){ localStorage.removeItem('yk_session'); }

function show(el, msg){
  if(!el) return;
  el.innerHTML = `<div class="alert">${msg}</div>`;
}

document.addEventListener('DOMContentLoaded', ()=>{
  const page = document.body.getAttribute('data-auth');
  const msg = document.getElementById('msg');

  if(page === "register"){
    const form = document.getElementById('registerForm');
    form.addEventListener('submit', (e)=>{
      e.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim().toLowerCase();
      const pass = form.password.value;

      if(!name || !email || pass.length < 6){
        return show(msg, "Please enter a name, a valid email, and a password (min 6 characters).");
      }
      const users = getUsers();
      if(users.some(u=>u.email===email)){
        return show(msg, "This email is already registered. Try logging in.");
      }

      users.push({ name, email, pass });
      setUsers(users);
      setSession(email);

      show(msg, `Account created. Welcome, <b>${name}</b>!`);
      setTimeout(()=> location.href="index.html", 900);
    });
  }

  if(page === "login"){
    const form = document.getElementById('loginForm');
    const session = getSession();
    if(session){
      show(msg, `You are logged in as <b>${session.email}</b>. <a href="#" id="logout"><b>Logout</b></a>`);
      setTimeout(()=>{
        const lo = document.getElementById('logout');
        if(lo) lo.addEventListener('click',(e)=>{ e.preventDefault(); clearSession(); location.reload(); });
      }, 0);
    }

    form.addEventListener('submit', (e)=>{
      e.preventDefault();
      const email = form.email.value.trim().toLowerCase();
      const pass = form.password.value;
      const user = getUsers().find(u=>u.email===email && u.pass===pass);
      if(!user) return show(msg, "Wrong email or password.");
      setSession(email);
      show(msg, `Welcome back, <b>${user.name}</b>!`);
      setTimeout(()=> location.href="index.html", 700);
    });
  }
});
