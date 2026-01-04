document.addEventListener('DOMContentLoaded', async () => {
    // Dropdown menu functionality
    const menuToggle = document.querySelector('.menu-toggle');
    const menuDropdown = document.querySelector('.menu-dropdown');

    if (menuToggle && menuDropdown) {
        menuToggle.addEventListener('click', (e) => {
            e.preventDefault();
            menuDropdown.classList.toggle('active');
        });

        // Close dropdown when clicking outside
        document.addEventListener('click', (e) => {
            if (!menuDropdown.contains(e.target)) {
                menuDropdown.classList.remove('active');
            }
        });
    }

    // Load theme from localStorage
    const currentTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);

    const homeEventsDiv = document.getElementById('home-events');
    const homePostsDiv = document.getElementById('home-posts');

    try {
        // Load events and posts from server
        const [eventsResponse, postsResponse] = await Promise.all([
            fetch('/api/events'),
            fetch('/api/posts')
        ]);
        const events = await eventsResponse.json();
        const posts = await postsResponse.json();

        // Display upcoming events (limit to 3)
        const upcomingEvents = events.filter(event => new Date(event.date) >= new Date()).slice(0, 3);
        homeEventsDiv.innerHTML = '';
        if (upcomingEvents.length === 0) {
            homeEventsDiv.innerHTML = '<p>No upcoming events.</p>';
        } else {
            upcomingEvents.forEach(event => {
                const eventDiv = document.createElement('div');
                eventDiv.className = 'home-item';
                let imageHtml = '';
                if (event.image) {
                    imageHtml = `<img src="${event.image}" alt="${event.name}" style="max-width: 100%; height: auto; margin-bottom: 0.5rem;">`;
                }
                eventDiv.innerHTML = `
                    ${imageHtml}
                    <h3>${event.name}</h3>
                    <p>${event.date}</p>
                    <p>${event.description.substring(0, 100)}...</p>
                `;
                homeEventsDiv.appendChild(eventDiv);
            });
        }

        // Display latest posts (limit to 3)
        const latestPosts = posts.slice(-3).reverse();
        homePostsDiv.innerHTML = '';
        if (latestPosts.length === 0) {
            homePostsDiv.innerHTML = '<p>No blog posts yet.</p>';
        } else {
            latestPosts.forEach(post => {
                const postDiv = document.createElement('div');
                postDiv.className = 'home-item';
                postDiv.innerHTML = `
                    <h3>${post.title}</h3>
                    <p>By ${post.author} on ${post.date}</p>
                    <p>${post.content.substring(0, 100)}...</p>
                `;
                homePostsDiv.appendChild(postDiv);
            });
        }
    } catch (error) {
        console.error('Error loading data:', error);
        homeEventsDiv.innerHTML = '<p>Error loading events.</p>';
        homePostsDiv.innerHTML = '<p>Error loading posts.</p>';
    }
}); 
document.addEventListener("DOMContentLoaded", async () => {

  const homeEventsDiv = document.getElementById("home-events");
  const homePostsDiv = document.getElementById("home-posts");

  let events = JSON.parse(localStorage.getItem("events")) || [];
  let blogs  = JSON.parse(localStorage.getItem("blogs"))  || [];

  // If backend exists, try API
  try {
    const [eRes, bRes] = await Promise.all([
      fetch("/api/events"),
      fetch("/api/posts")
    ]);
    events = await eRes.json();
    blogs = await bRes.json();
  } catch {
    console.log("Using localStorage data");
  }

  /* EVENTS */
  const upcoming = events
    .filter(e => new Date(e.date) >= new Date())
    .slice(0, 3);

  homeEventsDiv.innerHTML = upcoming.length
    ? ""
    : "<p>No upcoming events.</p>";

  upcoming.forEach(event => {
    const div = document.createElement("div");
    div.className = "home-item";
    div.innerHTML = `
      ${event.image ? `<img src="${event.image}">` : ""}
      <h3>${event.name}</h3>
      <p>${event.date}</p>
      <p>${event.description?.substring(0, 80)}...</p>
    `;
    homeEventsDiv.appendChild(div);
  });

  /* BLOGS */
  const latestBlogs = blogs.slice(-3).reverse();

  homePostsDiv.innerHTML = latestBlogs.length
    ? ""
    : "<p>No blog posts yet.</p>";

  latestBlogs.forEach(post => {
    const div = document.createElement("div");
    div.className = "home-item";
    div.innerHTML = `
      <h3>${post.title}</h3>
      <p><small>${post.date}</small></p>
      <p>${post.content.substring(0, 90)}...</p>
    `;
    homePostsDiv.appendChild(div);
  });

});
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});
// MENU TOGGLE
const menuBtn = document.getElementById("menuBtn");
const dropdownMenu = document.getElementById("dropdownMenu");

if (menuBtn) {
  menuBtn.onclick = (e) => {
    e.stopPropagation();
    dropdownMenu.classList.toggle("active");
  };

  document.addEventListener("click", () => {
    dropdownMenu.classList.remove("active");
  });
}

// LOGOUT
const logoutBtn = document.getElementById("logoutBtn");
if (logoutBtn) {
  logoutBtn.onclick = () => {
    localStorage.removeItem("currentUser");
    location.href = "index.html";
  };
}
 const upcoming = events
    .filter(e => new Date(e.date) >= new Date())
    .slice(0, 3);

  homeEventsDiv.innerHTML = upcoming.length
    ? ""
    : "<p>No upcoming events.</p>";

  upcoming.forEach(event => {
    const div = document.createElement("div");
    div.className = "home-item";
    div.innerHTML = `
      ${event.image ? `<img src="${event.image}">` : ""}
      <h3>${event.name}</h3>
      <p>${event.date}</p>
      <p>${event.description?.substring(0, 80)}...</p>
    `;
    homeEventsDiv.appendChild(div);
  });
