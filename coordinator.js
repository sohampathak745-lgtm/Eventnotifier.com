document.addEventListener("DOMContentLoaded", () => {

  const applyBox = document.getElementById("apply-redirect");
  const profileBox = document.getElementById("coordinator-profile");
  const dashboardBox = document.getElementById("dashboard");

  const coordinator = JSON.parse(
    localStorage.getItem("coordinatorProfile")
  );

  // Hide everything first
  applyBox.classList.add("hidden");
  profileBox.classList.add("hidden");
  dashboardBox.classList.add("hidden");

  // ❌ No coordinator data → show apply link
  if (!coordinator) {
    applyBox.classList.remove("hidden");
    return;
  }

  // ✅ Coordinator exists → show profile + uploads
  profileBox.classList.remove("hidden");
  dashboardBox.classList.remove("hidden");

  document.getElementById("p-name").innerText =
    coordinator.fullName || "-";
  document.getElementById("p-email").innerText =
    coordinator.collegeEmail || "-";
  document.getElementById("p-college").innerText =
    coordinator.college || "-";
  document.getElementById("p-dept").innerText =
    coordinator.city || "-";
  document.getElementById("p-position").innerText =
    coordinator.role || "-";

});document.addEventListener("DOMContentLoaded", () => {

  /* ========= USER CHECK ========= */
  const user = JSON.parse(localStorage.getItem("currentUser"));

  const loginBox = document.getElementById("login-required");
  const dashboard = document.getElementById("dashboard");

  if (!user) {
    if (loginBox) loginBox.classList.remove("hidden");
    if (dashboard) dashboard.classList.add("hidden");
    return;
  }

  if (loginBox) loginBox.classList.add("hidden");
  if (dashboard) dashboard.classList.remove("hidden");

  /* ========= STORAGE ========= */
  let events = JSON.parse(localStorage.getItem("events")) || [];
  let blogs = JSON.parse(localStorage.getItem("blogs")) || [];
  let gallery = JSON.parse(localStorage.getItem("gallery")) || [];

  /* ========= ELEMENTS ========= */
  const eventsList = document.getElementById("events");
  const blogsList = document.getElementById("blogs");
  const galleryBox = document.getElementById("gallery");

  /* ========= MODALS ========= */
  window.openModal = id => {
    document.getElementById(id).style.display = "flex";
  };

  window.closeModal = id => {
    document.getElementById(id).style.display = "none";
  };

  /* ========= EVENTS ========= */
  window.saveEvent = () => {
    const name = document.getElementById("event-name").value;
    const date = document.getElementById("event-date").value;
    const desc = document.getElementById("event-description").value;
    const imgFile = document.getElementById("event-image").files[0];

    if (!name || !date) return;

    const reader = new FileReader();
    reader.onload = () => {
      events.unshift({
        id: Date.now(),
        name,
        date,
        description: desc,
        image: imgFile ? reader.result : ""
      });

      localStorage.setItem("events", JSON.stringify(events));
      displayEvents();
      closeModal("eventModal");
    };

    imgFile ? reader.readAsDataURL(imgFile) : reader.onload();
  };

  function displayEvents() {
    eventsList.innerHTML = "";
    if (events.length === 0) {
      eventsList.innerHTML = "<li>No events yet</li>";
      return;
    }

    events.forEach(e => {
      const li = document.createElement("li");
      li.innerHTML = `
        ${e.image ? `<img src="${e.image}" style="width:80px;border-radius:6px;">` : ""}
        <strong>${e.name}</strong> (${e.date})
      `;
      eventsList.appendChild(li);
    });
  }

  /* ========= BLOGS ========= */
  window.saveBlog = () => {
    const title = document.getElementById("blog-title").value;
    const content = document.getElementById("blog-content").value;

    if (!title || !content) return;

    blogs.unshift({
      id: Date.now(),
      title,
      content,
      author: user.username || "Coordinator",
      date: new Date().toLocaleDateString()
    });

    localStorage.setItem("blogs", JSON.stringify(blogs));
    displayBlogs();
    closeModal("blogModal");
  };

  function displayBlogs() {
    blogsList.innerHTML = "";
    if (blogs.length === 0) {
      blogsList.innerHTML = "<li>No blogs yet</li>";
      return;
    }

    blogs.forEach(b => {
      const li = document.createElement("li");
      li.innerHTML = `<strong>${b.title}</strong> - ${b.author}`;
      blogsList.appendChild(li);
    });
  }

  /* ========= GALLERY ========= */
  window.saveImage = () => {
    const imgFile = document.getElementById("gallery-image").files[0];
    if (!imgFile) return;

    const reader = new FileReader();
    reader.onload = () => {
      gallery.unshift(reader.result);
      localStorage.setItem("gallery", JSON.stringify(gallery));
      displayGallery();
      closeModal("galleryModal");
    };
    reader.readAsDataURL(imgFile);
  };

  function displayGallery() {
    galleryBox.innerHTML = "";
    if (gallery.length === 0) return;

    gallery.forEach(img => {
      const image = document.createElement("img");
      image.src = img;
      image.style.width = "120px";
      image.style.margin = "8px";
      image.style.borderRadius = "8px";
      galleryBox.appendChild(image);
    });
  }

  /* ========= INIT ========= */
  displayEvents();
  displayBlogs();
  displayGallery();

});
document.addEventListener("DOMContentLoaded", () => {

  const user = JSON.parse(localStorage.getItem("currentUser"));

  const loginBox = document.getElementById("login-required");
  const applyBox = document.getElementById("apply-redirect");
  const profileBox = document.getElementById("coordinator-profile");
  const dashboard = document.getElementById("dashboard");

  /* ===== RESET ===== */
  [loginBox, applyBox, profileBox, dashboard].forEach(el => {
    if (el) el.classList.add("hidden");
  });

  /* ===== NOT LOGGED IN ===== */
  if (!user) {
    loginBox.classList.remove("hidden");
    return;
  }

  /* ===== NOT A COORDINATOR ===== */
  if (!user.isCoordinator) {
    applyBox.classList.remove("hidden");
    return;
  }

  /* ===== COORDINATOR ===== */
  profileBox.classList.remove("hidden");
  dashboard.classList.remove("hidden");

  /* ===== PROFILE DATA ===== */
  document.getElementById("p-name").textContent = user.fullName || "-";
  document.getElementById("p-email").textContent = user.email || "-";
  document.getElementById("p-college").textContent = user.college || "-";
  document.getElementById("p-dept").textContent = user.department || "-";
  document.getElementById("p-position").textContent = user.position || "-";

  // rest of dashboard logic continues here…
});document.addEventListener("DOMContentLoaded", () => {

  /* ================= USER CHECK ================= */
  const user = JSON.parse(localStorage.getItem("currentUser"));

  const loginBox = document.getElementById("login-required");
  const applyBox = document.getElementById("apply-redirect");
  const profileBox = document.getElementById("coordinator-profile");
  const dashboard = document.getElementById("dashboard");

  const nameEl = document.getElementById("p-name");
  const emailEl = document.getElementById("p-email");
  const collegeEl = document.getElementById("p-college");
  const deptEl = document.getElementById("p-dept");
  const positionEl = document.getElementById("p-position");

  /* ================= NOT LOGGED IN ================= */
  if (!user) {
    loginBox.classList.remove("hidden");
    return;
  }

  /* ================= GET COORDINATOR DATA ================= */
  const coordinator =
    JSON.parse(localStorage.getItem("coordinatorProfile")) || null;

  /* ================= NOT APPLIED ================= */
  if (!coordinator) {
    applyBox.classList.remove("hidden");
    return;
  }

  /* ================= SHOW PROFILE ================= */
  profileBox.classList.remove("hidden");
  dashboard.classList.remove("hidden");

  nameEl.textContent = coordinator.fullName;
  emailEl.textContent = coordinator.email;
  collegeEl.textContent = coordinator.college;
  deptEl.textContent = coordinator.department;
  positionEl.textContent = coordinator.role;

  /* ================= DATA ================= */
  let events = JSON.parse(localStorage.getItem("events")) || [];
  let blogs = JSON.parse(localStorage.getItem("blogs")) || [];
  let gallery = JSON.parse(localStorage.getItem("gallery")) || [];

  const eventsList = document.getElementById("events");
  const blogsList = document.getElementById("blogs");
  const galleryBox = document.getElementById("gallery");

  /* ================= MODAL HELPERS ================= */
  window.openModal = id => document.getElementById(id).classList.remove("hidden");
  window.closeModal = id => document.getElementById(id).classList.add("hidden");

  /* ================= EVENTS ================= */
  window.saveEvent = () => {
    const imgFile = document.getElementById("event-image").files[0];
    const reader = new FileReader();

    reader.onload = () => {
      events.unshift({
        id: Date.now(),
        name: document.getElementById("event-name").value,
        date: document.getElementById("event-date").value,
        description: document.getElementById("event-description").value,
        image: imgFile ? reader.result : ""
      });

      localStorage.setItem("events", JSON.stringify(events));
      renderEvents();
      closeModal("eventModal");
    };

    imgFile ? reader.readAsDataURL(imgFile) : reader.onload();
  };

  function renderEvents() {
    eventsList.innerHTML = "";
    events.forEach(e => {
      const li = document.createElement("li");
      li.innerHTML = `<strong>${e.name}</strong> (${e.date})`;
      eventsList.appendChild(li);
    });
  }

  /* ================= BLOGS ================= */
  window.saveBlog = () => {
    blogs.unshift({
      id: Date.now(),
      title: document.getElementById("blog-title").value,
      content: document.getElementById("blog-content").value
    });

    localStorage.setItem("blogs", JSON.stringify(blogs));
    renderBlogs();
    closeModal("blogModal");
  };

  function renderBlogs() {
    blogsList.innerHTML = "";
    blogs.forEach(b => {
      const li = document.createElement("li");
      li.innerHTML = `<strong>${b.title}</strong>`;
      blogsList.appendChild(li);
    });
  }

  /* ================= GALLERY ================= */
  window.saveImage = () => {
    const imgFile = document.getElementById("gallery-image").files[0];
    if (!imgFile) return;

    const reader = new FileReader();
    reader.onload = () => {
      gallery.unshift(reader.result);
      localStorage.setItem("gallery", JSON.stringify(gallery));
      renderGallery();
      closeModal("galleryModal");
    };
    reader.readAsDataURL(imgFile);
  };

  function renderGallery() {
    galleryBox.innerHTML = "";
    gallery.forEach(img => {
      const image = document.createElement("img");
      image.src = img;
      image.style.width = "120px";
      image.style.margin = "6px";
      galleryBox.appendChild(image);
    });
  }

  renderEvents();
  renderBlogs();
  renderGallery();
});
document.addEventListener("DOMContentLoaded", () => {

  const eventForm = document.getElementById("event-form");
  const postForm = document.getElementById("post-form");
  const eventsList = document.getElementById("events");
  const postsList = document.getElementById("posts");

  let events = JSON.parse(localStorage.getItem("events")) || [];
  let posts = JSON.parse(localStorage.getItem("blogs")) || [];

  /* ---------- DISPLAY ---------- */

  function displayEvents() {
    eventsList.innerHTML = "";
    events.forEach(event => {
      const li = document.createElement("li");
      li.innerHTML = `
        ${event.image ? `<img src="${event.image}" style="width:80px">` : ""}
        <strong>${event.name}</strong> (${event.date})
        <button onclick="deleteEvent(${event.id})">❌</button>
      `;
      eventsList.appendChild(li);
    });
  }

  function displayPosts() {
    postsList.innerHTML = "";
    posts.forEach(post => {
      const li = document.createElement("li");
      li.innerHTML = `
        <strong>${post.title}</strong> - ${post.author}
        <button onclick="deletePost(${post.id})">❌</button>
      `;
      postsList.appendChild(li);
    });
  }

  /* ---------- ADD EVENT ---------- */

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

  /* ---------- ADD BLOG ---------- */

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

  /* ---------- DELETE ---------- */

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

  /* ---------- INIT ---------- */
  displayEvents();
  displayPosts();
});
document.addEventListener("DOMContentLoaded", () => {

  const eventForm = document.getElementById("event-form");
  const eventsList = document.getElementById("events");

  let events = JSON.parse(localStorage.getItem("events")) || [];

  function saveEvents() {
    localStorage.setItem("events", JSON.stringify(events));
  }

  function displayEvents() {
    eventsList.innerHTML = "";

    if (events.length === 0) {
      eventsList.innerHTML = "<li>No events added yet</li>";
      return;
    }

    events.forEach(event => {
      const li = document.createElement("li");
      li.innerHTML = `
        <img src="${event.image}" style="max-width:120px;border-radius:8px;">
        <strong>${event.name}</strong><br>
        ${event.date}<br>
        <button onclick="deleteEvent(${event.id})">Delete</button>
      `;
      eventsList.appendChild(li);
    });
  }

  eventForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("event-name").value;
    const date = document.getElementById("event-date").value;
    const description = document.getElementById("event-description").value;
    const imageInput = document.getElementById("event-image");

    const reader = new FileReader();
    reader.onload = () => {
      const newEvent = {
        id: Date.now(),
        name,
        date,
        description,
        image: reader.result
      };

      events.push(newEvent);
      saveEvents();
      displayEvents();
      eventForm.reset();
    };

    if (imageInput.files[0]) {
      reader.readAsDataURL(imageInput.files[0]);
    }
  });

  window.deleteEvent = (id) => {
    events = events.filter(e => e.id !== id);
    saveEvents();
    displayEvents();
  };

  displayEvents();
});
/* ================= GALLERY UPLOAD ================= */

const galleryForm = document.getElementById("galleryForm");

let gallery = JSON.parse(localStorage.getItem("gallery")) || [];

if (galleryForm) {
  galleryForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const title = document.getElementById("galleryTitle").value;
    const description = document.getElementById("galleryDescription").value;
    const date = document.getElementById("galleryDate").value;
    const imageFile = document.getElementById("galleryImage").files[0];

    if (!imageFile) return;

    const reader = new FileReader();
    reader.onload = () => {
      gallery.unshift({
        id: Date.now(),
        title,
        description,
        date,
        image: reader.result
      });

      localStorage.setItem("gallery", JSON.stringify(gallery));

      alert("Photo uploaded successfully!");
      galleryForm.reset();
    };

    reader.readAsDataURL(imageFile);
  });
}
/* ================= GALLERY UPLOAD (SAVE ONLY) ================= */

document.addEventListener("DOMContentLoaded", () => {

  const galleryInput = document.getElementById("galleryInput");
  const galleryUploadBtn = document.getElementById("galleryUploadBtn");

  let galleryImages =
    JSON.parse(localStorage.getItem("galleryImages")) || [];

  if (!galleryUploadBtn) return;

  galleryUploadBtn.addEventListener("click", () => {
    const file = galleryInput.files[0];
    const title = document.getElementById("galleryTitle").value.trim();
    const desc = document.getElementById("galleryDescription").value.trim();

    if (!file) {
      alert("Please select an image");
      return;
    }

    // size limit (2MB)
    if (file.size > 2 * 1024 * 1024) {
      alert("Image too large (max 2MB)");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const newImage = {
        src: reader.result,
        title: title || "Untitled",
        desc: desc
      };
      galleryImages.unshift(newImage);
      localStorage.setItem(
        "galleryImages",
        JSON.stringify(galleryImages)
      );

      alert("Image uploaded successfully");
      document.getElementById("galleryTitle").value = "";
      document.getElementById("galleryDescription").value = "";
      galleryInput.value = "";
      renderGalleryManage();
    };

    reader.readAsDataURL(file);
  });

  // Function to render gallery manage section
  function renderGalleryManage() {
    const galleryManage = document.getElementById("galleryManage");
    galleryManage.innerHTML = "";

    if (galleryImages.length === 0) {
      galleryManage.innerHTML = "<p>No images uploaded yet.</p>";
      return;
    }

    galleryImages.forEach((item, index) => {
      // Handle backward compatibility
      const imgData = typeof item === 'string' ? { src: item, title: "Untitled", desc: "" } : item;

      const container = document.createElement("div");
      container.style.position = "relative";
      container.style.display = "inline-block";
      container.style.margin = "10px";

      const img = document.createElement("img");
      img.src = imgData.src;
      img.style.width = "150px";
      img.style.height = "150px";
      img.style.objectFit = "cover";
      img.style.borderRadius = "8px";
      img.style.boxShadow = "0 4px 8px rgba(0,0,0,0.2)";

      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "Delete";
      deleteBtn.style.position = "absolute";
      deleteBtn.style.top = "5px";
      deleteBtn.style.right = "5px";
      deleteBtn.style.background = "red";
      deleteBtn.style.color = "white";
      deleteBtn.style.border = "none";
      deleteBtn.style.borderRadius = "4px";
      deleteBtn.style.padding = "2px 6px";
      deleteBtn.style.cursor = "pointer";
      deleteBtn.onclick = () => {
        if (confirm("Are you sure you want to delete this image?")) {
          galleryImages.splice(index, 1);
          localStorage.setItem("galleryImages", JSON.stringify(galleryImages));
          renderGalleryManage();
        }
      };

      container.appendChild(img);
      container.appendChild(deleteBtn);
      galleryManage.appendChild(container);
    });
  }

  // Initial render
  renderGalleryManage();

});