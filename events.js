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

    const eventForm = document.getElementById('event-form');
    const eventsList = document.getElementById('events');
    const registerModal = document.getElementById('register-modal');
    const registerForm = document.getElementById('register-form');
    const closeModal = document.querySelector('.close');

    let events = [];

    // Load events from server
    async function loadEvents() {
        try {
            const response = await fetch('/api/events');
            events = await response.json();
            displayEvents();
        } catch (error) {
            console.error('Error loading events:', error);
        }
    }

    // Display events
    function displayEvents() {
        eventsList.innerHTML = '';
        events.forEach((event) => {
            const li = document.createElement('li');
            let imageHtml = '';
            if (event.image) {
                imageHtml = `<img src="${event.image}" alt="${event.name}" style="max-width: 200px; max-height: 150px; margin-bottom: 1rem;">`;
            }
            li.innerHTML = `
                ${imageHtml}
                <div class="event-name">${event.name}</div>
                <div class="event-date">${event.date}</div>
                <div>${event.description}</div>
                <button onclick="registerEvent(${event.id})">Register</button>
                <button onclick="deleteEvent(${event.id})">Delete</button>
            `;
            eventsList.appendChild(li);
        });
    }

    // Add event
    eventForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append('name', document.getElementById('event-name').value);
        formData.append('date', document.getElementById('event-date').value);
        formData.append('description', document.getElementById('event-description').value);
        const imageFile = document.getElementById('event-image').files[0];
        if (imageFile) {
            formData.append('image', imageFile);
        }

        try {
            const response = await fetch('/api/events', {
                method: 'POST',
                body: formData
            });
            const newEvent = await response.json();
            events.push(newEvent);
            displayEvents();
            eventForm.reset();
        } catch (error) {
            console.error('Error adding event:', error);
        }
    });

    // Register for event
    window.registerEvent = (eventId) => {
        document.getElementById('event-id').value = eventId;
        registerModal.style.display = 'block';
    };

    // Close modal
    closeModal.onclick = () => {
        registerModal.style.display = 'none';
    };

    window.onclick = (event) => {
        if (event.target == registerModal) {
            registerModal.style.display = 'none';
        }
    };

    // Submit registration
    registerForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const userName = document.getElementById('user-name').value;
        const userEmail = document.getElementById('user-email').value;
        const eventId = document.getElementById('event-id').value;

        try {
            await fetch('/api/registrations', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ userName, userEmail, eventId })
            });
            registerModal.style.display = 'none';
            registerForm.reset();
            alert('Registered successfully!');
        } catch (error) {
            console.error('Error registering:', error);
        }
    });

    // Delete event
    window.deleteEvent = async (id) => {
        try {
            await fetch(`/api/events/${id}`, { method: 'DELETE' });
            events = events.filter(event => event.id !== id);
            displayEvents();
        } catch (error) {
            console.error('Error deleting event:', error);
        }
    };

    // Initial load
    loadEvents();
});
document.addEventListener("DOMContentLoaded", () => {

  const eventsList = document.getElementById("events");

  let events = JSON.parse(localStorage.getItem("events")) || [];

  function displayEvents() {
    eventsList.innerHTML = "";

    if (events.length === 0) {
      eventsList.innerHTML = "<li>No upcoming events</li>";
      return;
    }

    events.forEach(event => {
      const li = document.createElement("li");
      li.className = "event-card";
      li.innerHTML = `
        <img src="${event.image}">
        <h3>${event.name}</h3>
        <p><strong>Date:</strong> ${event.date}</p>
        <p>${event.description}</p>
        <button onclick="registerEvent('${event.name}')">Register</button>
      `;
      eventsList.appendChild(li);
    });
  }

  window.registerEvent = (eventName) => {
    alert("Registered for " + eventName);
  };

  displayEvents();
});

/* TOGGLE FILTER MENU */
function toggleFilters() {
  const drawer = document.getElementById("filterDrawer");
  if (drawer) drawer.classList.toggle("open");
}

/* GET FILTER VALUES */
function getFilterValues() {
  return {
    search: document.getElementById("searchInput")?.value.trim().toLowerCase() || "",
    city: document.getElementById("cityFilter")?.value || "",
    college: document.getElementById("collegeFilter")?.value || "",
    type: document.getElementById("typeFilter")?.value || "",
    date: document.getElementById("dateFilter")?.value || ""
  };
}

/* GLOBAL CALLBACK (IMPORTANT) */
window.onFilterChange = function (filters) {
  // This is intentionally empty
  // Other JS files can use this
  console.log("Filters changed:", filters);
};

/* INPUT LISTENERS */
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(
    "#searchInput, #cityFilter, #collegeFilter, #typeFilter, #dateFilter"
  ).forEach(el => {
    if (!el) return;

    el.addEventListener("input", () => {
      const filters = getFilterValues();
      window.onFilterChange(filters);
    });
  });
});