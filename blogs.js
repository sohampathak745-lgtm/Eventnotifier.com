document.addEventListener("DOMContentLoaded", function () {
  let posts = JSON.parse(localStorage.getItem("blogs")) || [];
  let postsDiv = document.getElementById("posts");

  if (posts.length === 0) {
    postsDiv.innerHTML = "<p>No blog posts yet.</p>";
    return;
  }

  posts.forEach(post => {
    let div = document.createElement("div");
    div.className = "blog-post";
    div.innerHTML = `
      <h3>${post.title}</h3>
      <small>${post.date}</small>
      <p>${post.content}</p>
    `;
    postsDiv.appendChild(div);
  });
});