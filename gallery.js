/* =====================================
   GALLERY – LOCAL STORAGE (COORDINATOR ONLY UPLOAD)
   ===================================== */

document.addEventListener("DOMContentLoaded", () => {

  const gallery = document.getElementById("gallery");
  const uploadSection = document.getElementById("uploadSection");
  const manageSection = document.getElementById("manageSection");
  const imageInput = document.getElementById("imageInput");
  const uploadBtn = document.getElementById("uploadBtn");

  /* ===============================
     CHECK USER ROLE
     =============================== */
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  const isCoordinator =
    currentUser &&
    (currentUser.role === "coordinator" || currentUser.role === "admin");

  /* Hide upload and manage if not coordinator */
  if (!isCoordinator && uploadSection) {
    uploadSection.style.display = "none";
  }
  if (!isCoordinator && manageSection) {
    manageSection.style.display = "none";
  }

  /* ===============================
     LOAD GALLERY
     =============================== */
  let images = JSON.parse(localStorage.getItem("galleryImages")) || [];

  function renderGallery() {
    gallery.innerHTML = "";

    if (images.length === 0) {
      gallery.innerHTML = "<p>No images uploaded yet.</p>";
      return;
    }

    images.forEach(item => {
      // Handle backward compatibility: if item is string, convert to object
      const imgData = typeof item === 'string' ? { src: item, title: "Untitled", desc: "" } : item;

      const container = document.createElement("div");
      container.style.textAlign = "center";
      container.style.marginBottom = "20px";

      const img = document.createElement("img");
      img.src = imgData.src;
      img.style.width = "220px";
      img.style.borderRadius = "12px";
      img.style.boxShadow = "0 10px 25px rgba(0,0,0,0.2)";
      img.style.marginBottom = "10px";

      const title = document.createElement("h4");
      title.textContent = imgData.title || "Untitled";
      title.style.margin = "5px 0";

      const desc = document.createElement("p");
      desc.textContent = imgData.desc || "";
      desc.style.fontSize = "14px";
      desc.style.color = "#666";

      container.appendChild(img);
      container.appendChild(title);
      container.appendChild(desc);
      gallery.appendChild(container);
    });
  }

  renderGallery();

  // Function to render gallery manage section
  function renderGalleryManage() {
    const galleryManage = document.getElementById("galleryManage");
    if (!galleryManage) return;
    galleryManage.innerHTML = "";

    if (images.length === 0) {
      galleryManage.innerHTML = "<p>No images uploaded yet.</p>";
      return;
    }

    images.forEach((item, index) => {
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
          images.splice(index, 1);
          localStorage.setItem("galleryImages", JSON.stringify(images));
          renderGallery();
          renderGalleryManage();
        }
      };

      container.appendChild(img);
      container.appendChild(deleteBtn);
      galleryManage.appendChild(container);
    });
  }

  // Render manage section if coordinator
  if (isCoordinator) {
    renderGalleryManage();
  }

  /* ===============================
     UPLOAD IMAGE (COORDINATOR ONLY)
     =============================== */
  if (isCoordinator && uploadBtn) {
    uploadBtn.addEventListener("click", () => {
      const file = imageInput.files[0];
      const title = document.getElementById("imageTitle").value.trim();
      const desc = document.getElementById("imageDescription").value.trim();

      if (!file) {
        alert("Please select an image");
        return;
      }

      if (file.size > 2 * 1024 * 1024) {
        alert("Image must be under 2MB");
        return;
      }

      const reader = new FileReader();
      reader.onload = () => {
        const newImage = {
          src: reader.result,
          title: title || "Untitled",
          desc: desc
        };
        images.unshift(newImage);
        localStorage.setItem("galleryImages", JSON.stringify(images));
        document.getElementById("imageTitle").value = "";
        document.getElementById("imageDescription").value = "";
        imageInput.value = "";
        renderGallery();
        if (isCoordinator) renderGalleryManage();
      };
      reader.readAsDataURL(file);
    });
  }

});