document.addEventListener("DOMContentLoaded", () => {

  const loginForm = document.getElementById("login-form");

  if (!loginForm) return;

  loginForm.addEventListener("submit", e => {
    e.preventDefault();

    const username = document.getElementById("login-username").value.trim();
    const email = document.getElementById("login-email").value.trim();

    if (!username || !email) return;

    const user = {
      username,
      email,
      bio: "",
      photo: "",
      joined: Date.now()
    };

    localStorage.setItem("currentUser", JSON.stringify(user));
    window.location.href = "profile.html";
  });

});
document.addEventListener("DOMContentLoaded", () => {

  const loginTab = document.getElementById("loginTab");
  const signupTab = document.getElementById("signupTab");

  const loginForm = document.getElementById("loginForm");
  const signupForm = document.getElementById("signupForm");
  const msg = document.getElementById("msg");

  let users = JSON.parse(localStorage.getItem("users")) || [];

  /* TAB SWITCH */
  loginTab.onclick = () => {
    loginTab.classList.add("active");
    signupTab.classList.remove("active");
    loginForm.classList.remove("hidden");
    signupForm.classList.add("hidden");
    msg.textContent = "";
  };

  signupTab.onclick = () => {
    signupTab.classList.add("active");
    loginTab.classList.remove("active");
    signupForm.classList.remove("hidden");
    loginForm.classList.add("hidden");
    msg.textContent = "";
  };

  /* SIGNUP */
  signupForm.onsubmit = e => {
    e.preventDefault();

    const username = signupUsername.value.trim();
    const password = signupPassword.value.trim();

    if (users.find(u => u.username === username)) {
      msg.textContent = "Username already exists";
      return;
    }

    const newUser = {
      username,
      password,
      role: "user",
      joined: Date.now()
    };

    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("currentUser", JSON.stringify(newUser));

    window.location.href = "profile.html";
  };

  /* LOGIN */
  loginForm.onsubmit = e => {
    e.preventDefault();

    const username = loginUsername.value.trim();
    const password = loginPassword.value.trim();

    const user = users.find(
      u => u.username === username && u.password === password
    );

    if (!user) {
      msg.textContent = "Invalid username or password";
      return;
    }

    localStorage.setItem("currentUser", JSON.stringify(user));
    window.location.href = "profile.html";
  };

});
document.addEventListener("DOMContentLoaded", () => {
  const logoutBtn = document.getElementById("logoutBtn");

  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      localStorage.removeItem("currentUser");
      window.location.href = "login.html";
    });
  }
});