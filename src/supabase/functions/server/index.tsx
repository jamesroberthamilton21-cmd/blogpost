import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";

const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-525a2ea1/health", (c) => {
  return c.json({ status: "ok" });
});

// Get all blog posts
app.get("/make-server-525a2ea1/posts", async (c) => {
  try {
    const posts = await kv.getByPrefix("blog_post:");
    const sortedPosts = posts.sort((a, b) => {
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
    return c.json({ posts: sortedPosts });
  } catch (error) {
    console.log("Error fetching blog posts:", error);
    return c.json({ error: "Failed to fetch blog posts", details: error.message }, 500);
  }
});

// Get single blog post by ID
app.get("/make-server-525a2ea1/posts/:id", async (c) => {
  try {
    const id = c.req.param("id");
    const post = await kv.get(`blog_post:${id}`);
    
    if (!post) {
      return c.json({ error: "Blog post not found" }, 404);
    }
    
    return c.json({ post });
  } catch (error) {
    console.log("Error fetching blog post:", error);
    return c.json({ error: "Failed to fetch blog post", details: error.message }, 500);
  }
});

// Create new blog post
app.post("/make-server-525a2ea1/posts", async (c) => {
  try {
    const body = await c.req.json();
    const { title, excerpt, content, category, image, readTime } = body;
    
    if (!title || !content) {
      return c.json({ error: "Title and content are required" }, 400);
    }
    
    const id = crypto.randomUUID();
    const post = {
      id,
      title,
      excerpt: excerpt || "",
      content,
      category: category || "Uncategorized",
      image: image || "",
      readTime: readTime || "5 min",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    await kv.set(`blog_post:${id}`, post);
    return c.json({ post }, 201);
  } catch (error) {
    console.log("Error creating blog post:", error);
    return c.json({ error: "Failed to create blog post", details: error.message }, 500);
  }
});

// Update blog post
app.put("/make-server-525a2ea1/posts/:id", async (c) => {
  try {
    const id = c.req.param("id");
    const body = await c.req.json();
    
    const existingPost = await kv.get(`blog_post:${id}`);
    if (!existingPost) {
      return c.json({ error: "Blog post not found" }, 404);
    }
    
    const updatedPost = {
      ...existingPost,
      ...body,
      id, // Ensure ID doesn't change
      updatedAt: new Date().toISOString(),
    };
    
    await kv.set(`blog_post:${id}`, updatedPost);
    return c.json({ post: updatedPost });
  } catch (error) {
    console.log("Error updating blog post:", error);
    return c.json({ error: "Failed to update blog post", details: error.message }, 500);
  }
});

// Delete blog post
app.delete("/make-server-525a2ea1/posts/:id", async (c) => {
  try {
    const id = c.req.param("id");
    
    const existingPost = await kv.get(`blog_post:${id}`);
    if (!existingPost) {
      return c.json({ error: "Blog post not found" }, 404);
    }
    
    await kv.del(`blog_post:${id}`);
    return c.json({ message: "Blog post deleted successfully" });
  } catch (error) {
    console.log("Error deleting blog post:", error);
    return c.json({ error: "Failed to delete blog post", details: error.message }, 500);
  }
});

Deno.serve(app.fetch);