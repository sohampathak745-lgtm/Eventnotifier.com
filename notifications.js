document.addEventListener('DOMContentLoaded', () => {
    // Theme toggle functionality
    const themeToggle = document.getElementById('theme-toggle');
    const currentTheme = localStorage.getItem('theme') || 'light';

    // Set initial theme
    document.documentElement.setAttribute('data-theme', currentTheme);
    updateThemeButton(currentTheme);

    // Theme toggle event listener
    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';

        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeButton(newTheme);
    });

    function updateThemeButton(theme) {
        if (theme === 'dark') {
            themeToggle.textContent = '☀️ Light Mode';
        } else {
            themeToggle.textContent = '🌙 Dark Mode';
        }
    }

    const notificationsDiv = document.getElementById('notifications');

    // Load events from localStorage
    let events = JSON.parse(localStorage.getItem('events')) || [];

    // Get today's date
    const today = new Date().toISOString().split('T')[0];

    // Filter upcoming events
    const upcomingEvents = events.filter(event => event.date >= today);

    // Display notifications
    function displayNotifications() {
        notificationsDiv.innerHTML = '';
        if (upcomingEvents.length === 0) {
            notificationsDiv.innerHTML = '<p>No upcoming events.</p>';
            return;
        }
        upcomingEvents.forEach(event => {
            const notification = document.createElement('div');
            notification.className = 'notification';
            notification.innerHTML = `
                <h3>Reminder: ${event.name}</h3>
                <p>Date: ${event.date}</p>
                <p>${event.description}</p>
            `;
            notificationsDiv.appendChild(notification);
        });
    }

    displayNotifications();
});
document.addEventListener("DOMContentLoaded", () => {

  /* ================= THEME ================= */
  const themeToggle = document.getElementById("theme-toggle");
  const currentTheme = localStorage.getItem("theme") || "light";

  document.documentElement.setAttribute("data-theme", currentTheme);
  if (themeToggle) updateThemeButton(currentTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const theme = document.documentElement.getAttribute("data-theme");
      const newTheme = theme === "light" ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", newTheme);
      localStorage.setItem("theme", newTheme);
      updateThemeButton(newTheme);
    });
  }

  function updateThemeButton(theme) {
    themeToggle.textContent =
      theme === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode";
  }

  /* ================= DATA ================= */
  const notificationsDiv = document.getElementById("notifications");

  const events = JSON.parse(localStorage.getItem("events")) || [];
  const blogs  = JSON.parse(localStorage.getItem("blogs"))  || [];

  const today = new Date().toISOString().split("T")[0];

  const upcomingEvents = events.filter(e => e.date >= today);

  /* ================= DISPLAY ================= */
  function displayNotifications() {
    notificationsDiv.innerHTML = "";

    if (upcomingEvents.length === 0 && blogs.length === 0) {
      notificationsDiv.innerHTML = "<p>No notifications available.</p>";
      return;
    }

    /* 🔔 EVENT NOTIFICATIONS */
    if (upcomingEvents.length > 0) {
      const eventTitle = document.createElement("h2");
      eventTitle.textContent = "🔔 Event Notifications";
      notificationsDiv.appendChild(eventTitle);

      upcomingEvents.forEach(event => {
        const div = document.createElement("div");
        div.className = "notification event-note";
        div.innerHTML = `
          <h3>${event.name}</h3>
          <p><strong>Date:</strong> ${event.date}</p>
          <p>${event.description}</p>
        `;
        notificationsDiv.appendChild(div);
      });
    }

    /* 📝 BLOG NOTIFICATIONS */
    if (blogs.length > 0) {
      const blogTitle = document.createElement("h2");
      blogTitle.textContent = "📝 Blog Updates";
      notificationsDiv.appendChild(blogTitle);

      blogs.slice().reverse().forEach(blog => {
        const div = document.createElement("div");
        div.className = "notification blog-note";
        div.innerHTML = `
          <h3>${blog.title}</h3>
          <p><small>${blog.date}</small></p>
          <p>${blog.content.substring(0, 120)}...</p>
        `;
        notificationsDiv.appendChild(div);
      });
    }
  }

  displayNotifications();
});