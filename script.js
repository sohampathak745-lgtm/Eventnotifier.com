document.addEventListener('DOMContentLoaded', () => {
    // Theme toggle functionality
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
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
    }

    const postsContainer = document.getElementById('posts');

    let posts = [];
    let comments = [];

    // Load posts from server
    async function loadPosts() {
        try {
            const response = await fetch('/api/posts');
            posts = await response.json();
            displayPosts();
        } catch (error) {
            console.error('Error loading posts:', error);
        }
    }

    // Load comments for a post
    async function loadComments(postId) {
        try {
            const response = await fetch(`/api/comments?postId=${postId}`);
            const postComments = await response.json();
            displayComments(postId, postComments);
        } catch (error) {
            console.error('Error loading comments:', error);
        }
    }

    // Display comments
    function displayComments(postId, postComments) {
        const commentsDiv = document.getElementById(`comments-${postId}`);
        commentsDiv.innerHTML = '';
        postComments.forEach(comment => {
            const commentDiv = document.createElement('div');
            commentDiv.className = 'comment';
            commentDiv.innerHTML = `
                <strong>${comment.author}</strong>: ${comment.content}
            `;
            commentsDiv.appendChild(commentDiv);
        });
    }

    // Display posts
    function displayPosts() {
        postsContainer.innerHTML = '';
        posts.forEach((post) => {
            const postDiv = document.createElement('article');
            postDiv.className = 'post';
            postDiv.innerHTML = `
                <h3 class="post-title">${post.title}</h3>
                <p class="post-meta">By ${post.author} on ${post.date}</p>
                <p class="post-content">${post.content}</p>
                <div class="comments-section">
                    <h4>Comments</h4>
                    <div class="comments" id="comments-${post.id}"></div>
                    <form class="comment-form" data-post-id="${post.id}">
                        <input type="text" placeholder="Your Name" required>
                        <textarea placeholder="Your Comment" required></textarea>
                        <button type="submit">Add Comment</button>
                    </form>
                </div>
            `;
            postsContainer.appendChild(postDiv);
            loadComments(post.id);
        });
    }

    // Handle comment form submission
    postsContainer.addEventListener('submit', async (e) => {
        if (e.target.classList.contains('comment-form')) {
            e.preventDefault();
            const form = e.target;
            const postId = parseInt(form.dataset.postId);
            const inputs = form.querySelectorAll('input, textarea');
            const author = inputs[0].value;
            const content = inputs[1].value;

            try {
                const response = await fetch('/api/comments', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ postId, author, content })
                });
                const newComment = await response.json();
                loadComments(postId); // Reload comments for this post
                form.reset();
            } catch (error) {
                console.error('Error adding comment:', error);
            }
        }
    });

    // Initial load
    loadPosts();
});