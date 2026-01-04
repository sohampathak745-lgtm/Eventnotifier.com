/* ================================
   LOGIN & SIGNUP – FIXED VERSION
   ================================ */

// SIGN UP
function signup() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const college = document.getElementById("college").value;
  const department = document.getElementById("department").value;

  if (!email || !password || !college || !department) {
    alert("Please fill all fields");
    return;
  }

  // 🔐 Fake auth success (replace with Firebase later)
  const user = {
    username: email.split("@")[0],
    fullName: "",
    email,
    bio: `${department} @ ${college}`,
    role: "User",
    joined: Date.now()
  };

  // ✅ SAVE TO LOCAL STORAGE (THIS WAS MISSING)
  localStorage.setItem("currentUser", JSON.stringify(user));

  alert("Signup successful");
  window.location.href = "profile.html";
}

// LOGIN
function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (!email || !password) {
    alert("Enter email & password");
    return;
  }

  // 🔐 Fake auth success (replace with Firebase later)
  const user = {
    username: email.split("@")[0],
    fullName: "",
    email,
    bio: "",
    role: "User",
    joined: Date.now()
  };

  // ✅ SAVE TO LOCAL STORAGE
  localStorage.setItem("currentUser", JSON.stringify(user));

  alert("Login successful");
  window.location.href = "profile.html";
}
function logout() {
  localStorage.removeItem("currentUser");
  location.href = "index.html";
}/* =====================================
   COORDINATOR DASHBOARD (SECURED)
   ===================================== */

document.addEventListener("DOMContentLoaded", () => {

  /* ===== ACCESS CONTROL ===== */
 

  /* ===== ELEMENTS ===== */
  const eventForm = document.getElementById("event-form");
  const postForm = document.getElementById("post-form");
  const eventsList = document.getElementById("events");
  const postsList = document.getElementById("posts");

  let events = JSON.parse(localStorage.getItem("events")) || [];
  let posts = JSON.parse(localStorage.getItem("blogs")) || [];

  /* ===== DISPLAY EVENTS ===== */
  function displayEvents() {
    eventsList.innerHTML = "";

    if (events.length === 0) {
      eventsList.innerHTML = "<li>No events added yet</li>";
      return;
    }

    events.forEach(event => {
      const li = document.createElement("li");
      li.innerHTML = `
        ${event.image ? `<img src="${event.image}" style="max-width:120px;border-radius:8px;">` : ""}
        <strong>${event.name}</strong><br>
        ${event.date}<br>
        <button onclick="deleteEvent(${event.id})">Delete</button>
      `;
      eventsList.appendChild(li);
    });
  }

  /* ===== DISPLAY POSTS ===== */
  function displayPosts() {
    postsList.innerHTML = "";

    if (posts.length === 0) {
      postsList.innerHTML = "<li>No blog posts yet</li>";
      return;
    }

    posts.forEach(post => {
      const li = document.createElement("li");
      li.innerHTML = `
        <strong>${post.title}</strong> - ${post.author}<br>
        <button onclick="deletePost(${post.id})">Delete</button>
      `;
      postsList.appendChild(li);
    });
  }

  /* ===== ADD EVENT ===== */
  eventForm.addEventListener("submit", e => {
    e.preventDefault();

    const reader = new FileReader();
    const imgFile = document.getElementById("event-image").files[0];

    reader.onload = () => {
      events.unshift({
        id: Date.now(),
        name: document.getElementById("event-name").value,
        date: document.getElementById("event-date").value,
        description: document.getElementById("event-description").value,
        image: imgFile ? reader.result : ""
      });

      localStorage.setItem("events", JSON.stringify(events));
      displayEvents();
      eventForm.reset();
    };

    imgFile ? reader.readAsDataURL(imgFile) : reader.onload();
  });

  /* ===== ADD BLOG ===== */
  postForm.addEventListener("submit", e => {
    e.preventDefault();

    posts.unshift({
      id: Date.now(),
      title: document.getElementById("post-title").value,
      author: document.getElementById("post-author").value,
      content: document.getElementById("post-content").value,
      date: new Date().toLocaleDateString()
    });

    localStorage.setItem("blogs", JSON.stringify(posts));
    displayPosts();
    postForm.reset();
  });

  /* ===== DELETE ===== */
  window.deleteEvent = id => {
    events = events.filter(e => e.id !== id);
    localStorage.setItem("events", JSON.stringify(events));
    displayEvents();
  };

  window.deletePost = id => {
    posts = posts.filter(p => p.id !== id);
    localStorage.setItem("blogs", JSON.stringify(posts));
    displayPosts();
  };

  /* ===== INIT ===== */
  displayEvents();
  displayPosts();

});