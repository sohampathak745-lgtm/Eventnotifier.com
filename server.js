const express = require('express');
const path = require('path');
const cors = require('cors');
const bodyParser = require('body-parser');
const multer = require('multer');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Serve static files
app.use(express.static(path.join(__dirname)));

// Storage for uploaded images
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});
const upload = multer({ storage: storage });

// In-memory storage for events (in production, use database)
let events = [];
let posts = [];
let registrations = [];
let comments = [];

// Routes
app.get('/api/events', (req, res) => {
  res.json(events);
});

app.post('/api/events', upload.single('image'), (req, res) => {
  const { name, date, description } = req.body;
  const image = req.file ? `/uploads/${req.file.filename}` : null;
  const event = { id: Date.now(), name, date, description, image };
  events.push(event);
  res.json(event);
});

app.delete('/api/events/:id', (req, res) => {
  const id = parseInt(req.params.id);
  events = events.filter(event => event.id !== id);
  res.json({ message: 'Event deleted' });
});

app.get('/api/posts', (req, res) => {
  res.json(posts);
});

app.post('/api/posts', (req, res) => {
  const { title, author, date, content } = req.body;
  const post = { id: Date.now(), title, author, date, content };
  posts.push(post);
  res.json(post);
});

app.delete('/api/posts/:id', (req, res) => {
  const id = parseInt(req.params.id);
  posts = posts.filter(post => post.id !== id);
  res.json({ message: 'Post deleted' });
});

app.get('/api/registrations', (req, res) => {
  res.json(registrations);
});

app.post('/api/registrations', (req, res) => {
  const { userName, userEmail, eventId } = req.body;
  const registration = { id: Date.now(), userName, userEmail, eventId };
  registrations.push(registration);
  res.json(registration);
});

app.get('/api/comments', (req, res) => {
  const { postId } = req.query;
  if (postId) {
    const postComments = comments.filter(comment => comment.postId == postId);
    res.json(postComments);
  } else {
    res.json(comments);
  }
});

app.post('/api/comments', (req, res) => {
  const { postId, author, content } = req.body;
  const comment = { id: Date.now(), postId, author, content };
  comments.push(comment);
  res.json(comment);
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});