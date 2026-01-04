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

        // Also update the settings form if it exists
        const themeSelect = document.getElementById('theme');
        if (themeSelect) {
            themeSelect.value = newTheme;
        }
    });

    function updateThemeButton(theme) {
        if (theme === 'dark') {
            themeToggle.textContent = '☀️ Light Mode';
        } else {
            themeToggle.textContent = '🌙 Dark Mode';
        }
    }

    // Settings management
    const statusMessage = document.getElementById('settings-status');

    // Default settings
    const defaultSettings = {
        // Appearance
        theme: 'light',
        fontSize: 'medium',
        reducedMotion: false,

        // Notifications
        pushNotifications: true,
        emailNotifications: true,
        eventReminders: '1day',
        newsletter: false,

        // Privacy
        profileVisibility: 'public',
        dataSharing: false,
        activityStatus: true,

        // Account
        language: 'en',
        timezone: 'UTC'
    };

    // Load settings from localStorage
    function loadSettings() {
        const savedSettings = JSON.parse(localStorage.getItem('userSettings')) || {};

        // Merge with defaults
        const settings = { ...defaultSettings, ...savedSettings };

        // Apply settings to form
        document.getElementById('theme').value = settings.theme;
        document.getElementById('font-size').value = settings.fontSize;
        document.getElementById('reduced-motion').checked = settings.reducedMotion;

        document.getElementById('push-notifications').checked = settings.pushNotifications;
        document.getElementById('email-notifications').checked = settings.emailNotifications;
        document.getElementById('event-reminders').value = settings.eventReminders;
        document.getElementById('newsletter').checked = settings.newsletter;

        document.getElementById('profile-visibility').value = settings.profileVisibility;
        document.getElementById('data-sharing').checked = settings.dataSharing;
        document.getElementById('activity-status').checked = settings.activityStatus;

        document.getElementById('language').value = settings.language;
        document.getElementById('timezone').value = settings.timezone;

        // Apply settings to page
        applySettings(settings);

        return settings;
    }

    // Save settings to localStorage
    function saveSettings(settings) {
        localStorage.setItem('userSettings', JSON.stringify(settings));
        localStorage.setItem('theme', settings.theme);
        showStatus('Settings saved successfully!', 'success');
    }

    // Apply settings to the page
    function applySettings(settings) {
        // Apply theme
        document.documentElement.setAttribute('data-theme', settings.theme);
        updateThemeButton(settings.theme);

        // Apply font size
        document.documentElement.style.fontSize = {
            'small': '14px',
            'medium': '16px',
            'large': '18px'
        }[settings.fontSize] || '16px';

        // Apply reduced motion
        if (settings.reducedMotion) {
            document.documentElement.style.setProperty('--animation-duration', '0s');
        } else {
            document.documentElement.style.removeProperty('--animation-duration');
        }
    }

    // Show status message
    function showStatus(message, type) {
        statusMessage.textContent = message;
        statusMessage.className = `status-message ${type}`;
        statusMessage.style.display = 'block';

        setTimeout(() => {
            statusMessage.style.display = 'none';
        }, 3000);
    }

    // Event listeners for forms
    document.getElementById('save-all-btn').addEventListener('click', () => {
        const settings = {
            // Appearance
            theme: document.getElementById('theme').value,
            fontSize: document.getElementById('font-size').value,
            reducedMotion: document.getElementById('reduced-motion').checked,

            // Notifications
            pushNotifications: document.getElementById('push-notifications').checked,
            emailNotifications: document.getElementById('email-notifications').checked,
            eventReminders: document.getElementById('event-reminders').value,
            newsletter: document.getElementById('newsletter').checked,

            // Privacy
            profileVisibility: document.getElementById('profile-visibility').value,
            dataSharing: document.getElementById('data-sharing').checked,
            activityStatus: document.getElementById('activity-status').checked,

            // Account
            language: document.getElementById('language').value,
            timezone: document.getElementById('timezone').value
        };

        saveSettings(settings);
        applySettings(settings);
    });

    // Reset to defaults
    document.getElementById('reset-btn').addEventListener('click', () => {
        if (confirm('Are you sure you want to reset all settings to default?')) {
            saveSettings(defaultSettings);
            loadSettings();
            showStatus('Settings reset to defaults!', 'success');
        }
    });

    // Change password (placeholder)
    document.getElementById('change-password-btn').addEventListener('click', () => {
        const newPassword = prompt('Enter new password:');
        if (newPassword) {
            // In a real app, this would make an API call
            showStatus('Password changed successfully!', 'success');
        }
    });

    // Export data (placeholder)
    document.getElementById('export-data-btn').addEventListener('click', () => {
        const data = {
            settings: JSON.parse(localStorage.getItem('userSettings') || '{}'),
            events: JSON.parse(localStorage.getItem('events') || '[]'),
            registrations: JSON.parse(localStorage.getItem('registrations') || '[]')
        };

        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'user-data-export.json';
        a.click();
        URL.revokeObjectURL(url);

        showStatus('Data exported successfully!', 'success');
    });

    // Delete account (placeholder)
    document.getElementById('delete-account-btn').addEventListener('click', () => {
        if (confirm('Are you sure you want to delete your account? This action cannot be undone!')) {
            if (confirm('This will permanently delete all your data. Are you absolutely sure?')) {
                // In a real app, this would make an API call
                localStorage.clear();
                showStatus('Account deleted successfully!', 'success');
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 2000);
            }
        }
    });

    // Theme select change
    document.getElementById('theme').addEventListener('change', (e) => {
        const theme = e.target.value;
        if (theme === 'auto') {
            // Detect system preference
            const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            document.documentElement.setAttribute('data-theme', prefersDark ? 'dark' : 'light');
        } else {
            document.documentElement.setAttribute('data-theme', theme);
        }
        updateThemeButton(theme === 'auto' ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light') : theme);
    });

    // Font size change
    document.getElementById('font-size').addEventListener('change', (e) => {
        const fontSize = e.target.value;
        document.documentElement.style.fontSize = {
            'small': '14px',
            'medium': '16px',
            'large': '18px'
        }[fontSize] || '16px';
    });

    // Reduced motion change
    document.getElementById('reduced-motion').addEventListener('change', (e) => {
        const reducedMotion = e.target.checked;
        if (reducedMotion) {
            document.documentElement.style.setProperty('--animation-duration', '0s');
        } else {
            document.documentElement.style.removeProperty('--animation-duration');
        }
    });

    // Load settings on page load
    loadSettings();
});
document.addEventListener('DOMContentLoaded', () => {

    const statusMessage = document.getElementById('settings-status');

    const defaultSettings = {
        theme: 'light',
        fontSize: 'medium',
        reducedMotion: false,

        pushNotifications: true,
        emailNotifications: true,
        eventReminders: '1day',
        newsletter: false,

        profileVisibility: 'public',
        dataSharing: false,
        activityStatus: true,

        language: 'en',
        timezone: 'UTC'
    };

    // Load settings
    function loadSettings() {
        const saved = JSON.parse(localStorage.getItem('userSettings')) || {};
        const settings = { ...defaultSettings, ...saved };

        document.getElementById('theme').value = settings.theme;
        document.getElementById('font-size').value = settings.fontSize;
        document.getElementById('reduced-motion').checked = settings.reducedMotion;

        document.getElementById('push-notifications').checked = settings.pushNotifications;
        document.getElementById('email-notifications').checked = settings.emailNotifications;
        document.getElementById('event-reminders').value = settings.eventReminders;
        document.getElementById('newsletter').checked = settings.newsletter;

        document.getElementById('profile-visibility').value = settings.profileVisibility;
        document.getElementById('data-sharing').checked = settings.dataSharing;
        document.getElementById('activity-status').checked = settings.activityStatus;

        document.getElementById('language').value = settings.language;
        document.getElementById('timezone').value = settings.timezone;

        applySettings(settings);
    }

    function saveSettings(settings) {
        localStorage.setItem('userSettings', JSON.stringify(settings));
        showStatus('Settings saved successfully!', 'success');
    }

    function applySettings(settings) {
        // Theme
        if (settings.theme === 'auto') {
            const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            document.documentElement.setAttribute('data-theme', prefersDark ? 'dark' : 'light');
        } else {
            document.documentElement.setAttribute('data-theme', settings.theme);
        }

        // Font size
        document.documentElement.style.fontSize = {
            small: '14px',
            medium: '16px',
            large: '18px'
        }[settings.fontSize];

        // Reduced motion
        if (settings.reducedMotion) {
            document.documentElement.style.setProperty('--animation-duration', '0s');
        } else {
            document.documentElement.style.removeProperty('--animation-duration');
        }
    }

    function showStatus(msg, type) {
        statusMessage.textContent = msg;
        statusMessage.className = `status-message ${type}`;
        statusMessage.style.display = 'block';
        setTimeout(() => statusMessage.style.display = 'none', 3000);
    }

    document.getElementById('save-all-btn').addEventListener('click', () => {
        const settings = {
            theme: document.getElementById('theme').value,
            fontSize: document.getElementById('font-size').value,
            reducedMotion: document.getElementById('reduced-motion').checked,

            pushNotifications: document.getElementById('push-notifications').checked,
            emailNotifications: document.getElementById('email-notifications').checked,
            eventReminders: document.getElementById('event-reminders').value,
            newsletter: document.getElementById('newsletter').checked,

            profileVisibility: document.getElementById('profile-visibility').value,
            dataSharing: document.getElementById('data-sharing').checked,
            activityStatus: document.getElementById('activity-status').checked,

            language: document.getElementById('language').value,
            timezone: document.getElementById('timezone').value
        };

        saveSettings(settings);
        applySettings(settings);
    });

    document.getElementById('reset-btn').addEventListener('click', () => {
        if (confirm('Reset all settings to default?')) {
            localStorage.setItem('userSettings', JSON.stringify(defaultSettings));
            loadSettings();
            showStatus('Settings reset!', 'success');
        }
    });

    document.getElementById('delete-account-btn').addEventListener('click', () => {
        if (confirm('This will delete all data. Continue?')) {
            localStorage.clear();
            alert('Account deleted');
            window.location.href = 'index.html';
        }
    });

    loadSettings();
});
document.addEventListener('DOMContentLoaded', () => {

  const status = document.getElementById('settings-status');

  const defaults = {
    theme: 'light',
    fontSize: 'medium',
    reducedMotion: false,
    pushNotifications: true,
    emailNotifications: true,
    eventReminders: '1day',
    newsletter: false,
    profileVisibility: 'public',
    dataSharing: false,
    activityStatus: true,
    language: 'en',
    timezone: 'UTC'
  };

  function load() {
    const saved = JSON.parse(localStorage.getItem('userSettings')) || {};
    const s = { ...defaults, ...saved };

    Object.entries(s).forEach(([key, val]) => {
      const el = document.getElementById(key.replace(/[A-Z]/g, m => '-' + m.toLowerCase()));
      if (!el) return;
      if (el.type === 'checkbox') el.checked = val;
      else el.value = val;
    });

    apply(s);
  }

  function save(s) {
    localStorage.setItem('userSettings', JSON.stringify(s));
    show('Settings saved ✔');
  }

  function apply(s) {
    if (s.theme === 'auto') {
      document.documentElement.setAttribute(
        'data-theme',
        matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
      );
    } else {
      document.documentElement.setAttribute('data-theme', s.theme);
    }

    document.documentElement.style.fontSize = {
      small: '14px',
      medium: '16px',
      large: '18px'
    }[s.fontSize];
  }

  function show(msg) {
    status.textContent = msg;
    status.style.display = 'block';
    setTimeout(() => status.style.display = 'none', 2500);
  }

  document.getElementById('save-all-btn').onclick = () => {
    const s = {};
    Object.keys(defaults).forEach(k => {
      const el = document.getElementById(k.replace(/[A-Z]/g, m => '-' + m.toLowerCase()));
      if (!el) return;
      s[k] = el.type === 'checkbox' ? el.checked : el.value;
    });
    save(s);
    apply(s);
  };

  document.getElementById('reset-btn').onclick = () => {
    localStorage.setItem('userSettings', JSON.stringify(defaults));
    load();
    show('Reset to default ✔');
  };

  document.getElementById('delete-account-btn').onclick = () => {
    if (confirm('Delete account permanently?')) {
      localStorage.clear();
      location.href = 'index.html';
    }
  };

  load();
});
