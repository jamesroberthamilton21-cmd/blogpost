const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3003;

// Create uploads directory if it doesn't exist
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: uploadsDir,
  filename: (req, file, cb) => {
    const uniqueName = `${uuidv4()}${path.extname(file.originalname)}`;
    cb(null, uniqueName);
  }
});

const upload = multer({ storage });

// In-memory store for demo purposes (in production, use a database)
let blogPosts = [
  // Sample blog post
  {
    id: 'sample-post-1',
    title: 'Welcome to the Blog Admin',
    excerpt: 'This is the first blog post created with the admin panel',
    content: 'Hello! This is your first blog post. You can edit this content from the admin panel.',
    category: 'Welcome',
    image: 'https://via.placeholder.com/800x400?text=Welcome+Post',
    readTime: '2 min',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
];

// Middleware
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3002', 'http://localhost:3000'], // Allow multiple origins
  credentials: true
}));
app.use(express.json());

// Serve uploaded images
app.use('/uploads', express.static(uploadsDir));

// Routes (mimicking the Supabase function endpoints)
app.get('/make-server-525a2ea1/posts', (req, res) => {
  // Sort by creation date, newest first
  const sortedPosts = [...blogPosts].sort((a, b) => {
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });

  res.json({ posts: sortedPosts });
});

app.get('/make-server-525a2ea1/posts/:id', (req, res) => {
  const post = blogPosts.find(p => p.id === req.params.id);

  if (!post) {
    return res.status(404).json({ error: 'Blog post not found' });
  }

  res.json({ post });
});

app.post('/make-server-525a2ea1/posts', upload.single('image'), (req, res) => {
  const { title, excerpt, content, category, readTime } = req.body;

  if (!title || !content) {
    return res.status(400).json({ error: 'Title and content are required' });
  }

  // Handle image upload
  let imageUrl = '';
  if (req.file) {
    // If file uploaded, use the server URL
    imageUrl = `http://localhost:${PORT}/uploads/${req.file.filename}`;
  } else {
    // If URL provided, use that
    imageUrl = req.body.image || '';
  }

  const newPost = {
    id: uuidv4(),
    title,
    excerpt: excerpt || '',
    content,
    category: category || 'Uncategorized',
    image: imageUrl,
    readTime: readTime || '5 min',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  blogPosts.push(newPost);
  res.status(201).json({ post: newPost });
});

app.put('/make-server-525a2ea1/posts/:id', (req, res) => {
  const postIndex = blogPosts.findIndex(p => p.id === req.params.id);

  if (postIndex === -1) {
    return res.status(404).json({ error: 'Blog post not found' });
  }

  const existingPost = blogPosts[postIndex];
  const updatedPost = {
    ...existingPost,
    ...req.body,
    id: req.params.id, // Ensure ID doesn't change
    updatedAt: new Date().toISOString(),
  };

  blogPosts[postIndex] = updatedPost;
  res.json({ post: updatedPost });
});

app.delete('/make-server-525a2ea1/posts/:id', (req, res) => {
  const postIndex = blogPosts.findIndex(p => p.id === req.params.id);

  if (postIndex === -1) {
    return res.status(404).json({ error: 'Blog post not found' });
  }

  blogPosts.splice(postIndex, 1);
  res.json({ message: 'Blog post deleted successfully' });
});

// Health check
app.get('/make-server-525a2ea1/health', (req, res) => {
  res.json({ status: 'ok', message: 'Local development server is running' });
});

app.listen(PORT, () => {
  console.log(`🚀 Local blog API server running on http://localhost:${PORT}`);
  console.log(`📝 Admin Panel API available at http://localhost:${PORT}/make-server-525a2ea1/posts`);
});
