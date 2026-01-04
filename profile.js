document.addEventListener("DOMContentLoaded", () => {

  const user = JSON.parse(localStorage.getItem("currentUser"));

  const loginBox = document.getElementById("login-required");
  const profileBox = document.getElementById("profile-section");

  const usernameEl = document.getElementById("profile-username");
  const emailEl = document.getElementById("profile-email");
  const bioEl = document.getElementById("profile-bio");
  const roleEl = document.getElementById("profile-role");
  const joinedEl = document.getElementById("profile-joined");

  const avatarImg = document.getElementById("profile-avatar");
  const avatarInput = document.getElementById("avatarInput");
  const changeAvatarBtn = document.getElementById("changeAvatarBtn");
  const logoutBtn = document.getElementById("logoutBtn");

  if (!user) {
    loginBox.classList.remove("hidden");
    profileBox.classList.add("hidden");
    return;
  }

  loginBox.classList.add("hidden");
  profileBox.classList.remove("hidden");

  user.joined = user.joined || Date.now();

  usernameEl.textContent = user.username || "-";
  emailEl.textContent = user.email || "-";
  bioEl.textContent = user.bio || "-";
  roleEl.textContent = "User";
  joinedEl.textContent = new Date(user.joined).toDateString();

  if (user.photo) avatarImg.src = user.photo;

  changeAvatarBtn.onclick = () => avatarInput.click();

  avatarInput.onchange = () => {
    const file = avatarInput.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      user.photo = reader.result;
      localStorage.setItem("currentUser", JSON.stringify(user));
      avatarImg.src = reader.result;
    };
    reader.readAsDataURL(file);
  };

  logoutBtn.onclick = () => {
    localStorage.removeItem("currentUser");
    window.location.href = "index.html";
  };

});
document.addEventListener("DOMContentLoaded", () => {
  const user = JSON.parse(localStorage.getItem("currentUser"));

  if (!user) {
    window.location.href = "login.html";
    return;
  }

  // profile rendering code continues...
});document.addEventListener("DOMContentLoaded", () => {
  const logoutBtn = document.getElementById("logoutBtn");

  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      localStorage.removeItem("currentUser");
      window.location.href = "login.html";
    });
  }
});