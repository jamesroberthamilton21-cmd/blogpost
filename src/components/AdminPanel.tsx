// AdminPanel.tsx
import { useState, useEffect } from "react";
import { Plus, Edit, Trash2, Save, X } from "lucide-react";
import { projectId, publicAnonKey } from "../utils/supabase/info";
import "./AdminPanel.css"; // ← CSS now in separate file

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  image: string;
  readTime: string;
  createdAt: string;
  updatedAt: string;
}

export function AdminPanel() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    title: "",
    excerpt: "",
    content: "",
    category: "",
    image: "",
    imageFile: null as File | null,
    readTime: "",
  });

  // Use local server for development, uncomment when deploying to Supabase
  const API_URL = `http://localhost:3003/make-server-525a2ea1`;
  // const API_URL = `https://${projectId}.supabase.co/functions/v1/make-server-525a2ea1`;

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const response = await fetch(`${API_URL}/posts`, {
        // Remove auth header for local development
        // headers: {
        //   Authorization: `Bearer ${publicAnonKey}`,
        // },
      });
      const data = await response.json();
      if (response.ok) {
        setPosts(data.posts);
      } else {
        console.error("Failed to fetch posts:", data);
      }
    } catch (error) {
      console.error("Error fetching posts:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const url = editingPost
        ? `${API_URL}/posts/${editingPost.id}`
        : `${API_URL}/posts`;

      const method = editingPost ? "PUT" : "POST";

      let body;
      let headers = {
        // Remove auth header for local development
        // Authorization: `Bearer ${publicAnonKey}`,
      };

      // If there's a file to upload, use FormData
      if (formData.imageFile) {
        const formDataToSend = new FormData();
        formDataToSend.append('title', formData.title);
        formDataToSend.append('excerpt', formData.excerpt);
        formDataToSend.append('content', formData.content);
        formDataToSend.append('category', formData.category);
        formDataToSend.append('readTime', formData.readTime);
        formDataToSend.append('image', formData.imageFile);

        body = formDataToSend;
        // Don't set Content-Type header - let browser set it with boundary
      } else {
        // If no file, send as JSON
        headers = {
          ...headers,
          "Content-Type": "application/json",
        };
        body = JSON.stringify({
          title: formData.title,
          excerpt: formData.excerpt,
          content: formData.content,
          category: formData.category,
          image: formData.image,
          readTime: formData.readTime,
        });
      }

      const response = await fetch(url, {
        method,
        headers,
        body,
      });

      const data = await response.json();

      if (response.ok) {
        await fetchPosts();
        resetForm();
      } else {
        console.error("Failed to save post:", data);
        alert(`Error: ${data.error || "Failed to save post"}`);
      }
    } catch (error) {
      console.error("Error saving post:", error);
      alert("Error saving post. Please try again.");
    }
  };

  const handleEdit = (post: BlogPost) => {
    setEditingPost(post);
    setFormData({
      title: post.title,
      excerpt: post.excerpt,
      content: post.content,
      category: post.category,
      image: post.image,
      imageFile: null,
      readTime: post.readTime,
    });
    setIsEditing(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this post?")) return;

    try {
      const response = await fetch(`${API_URL}/posts/${id}`, {
        method: "DELETE",
        // Remove auth header for local development
        // headers: {
        //   Authorization: `Bearer ${publicAnonKey}`,
        // },
      });

      if (response.ok) {
        await fetchPosts();
      } else {
        const data = await response.json();
        console.error("Failed to delete post:", data);
        alert(`Error: ${data.error || "Failed to delete post"}`);
      }
    } catch (error) {
      console.error("Error deleting post:", error);
      alert("Error deleting post. Please try again.");
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData(prev => ({ ...prev, imageFile: file, image: "" }));
    }
  };

  const resetForm = () => {
    setFormData({
      title: "",
      excerpt: "",
      content: "",
      category: "",
      image: "",
      imageFile: null,
      readTime: "",
    });
    setEditingPost(null);
    setIsEditing(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="admin-panel-header">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1>Admin Panel</h1>
              <p className="text-gray-600 text-sm mt-1">Manage your blog posts</p>
            </div>
            {isEditing ? (
              <button
                onClick={resetForm}
                className="cancel-form-button text-white px-3 py-2 rounded text-sm font-medium"
              >
                Cancel
              </button>
            ) : (
              <button
                onClick={() => setIsEditing(true)}
                className="new-post-button text-white px-3 py-2 rounded text-sm font-medium"
              >
                Create New Post
              </button>
            )}
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Editor Form */}
        {isEditing && (
          <div className="admin-form-container rounded-2xl p-8 mb-8 form-enter shadow-2xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-4">
                <div className="form-field">
                  <label className="block text-gray-700 font-medium mb-1">Title *</label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="form-input w-full px-3 py-2 rounded text-base border border-gray-300"
                    placeholder="Enter post title"
                  />
                </div>

                <div className="form-field">
                  <label className="block text-gray-700 font-medium mb-1">Excerpt</label>
                  <textarea
                    value={formData.excerpt}
                    onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                    className="form-input w-full px-3 py-2 rounded text-base border border-gray-300 resize-none"
                    placeholder="Brief description"
                    rows={2}
                  />
                </div>

                <div className="form-field">
                  <label className="block text-gray-700 font-medium mb-1">Content *</label>
                  <textarea
                    required
                    value={formData.content}
                    onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                    className="form-input w-full px-3 py-2 rounded text-base border border-gray-300 resize-vertical"
                    placeholder="Write your post content here..."
                    rows={6}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="form-field">
                    <label className="block text-gray-700 font-medium mb-1">Category</label>
                    <input
                      type="text"
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="form-input w-full px-3 py-2 rounded text-base border border-gray-300"
                      placeholder="e.g., Freelancing Tips"
                    />
                  </div>

                  <div className="form-field">
                    <label className="block text-gray-700 font-medium mb-1">Read Time</label>
                    <input
                      type="text"
                      value={formData.readTime}
                      onChange={(e) => setFormData({ ...formData, readTime: e.target.value })}
                      className="form-input w-full px-3 py-2 rounded text-base border border-gray-300"
                      placeholder="e.g., 5 min"
                    />
                  </div>

                  <div className="form-field">
                    <label className="block text-gray-700 font-medium mb-1">Image</label>
                    <div className="space-y-2">
                      <input
                        type="url"
                        value={formData.image}
                        onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                        className="form-input w-full px-3 py-2 rounded text-base border border-gray-300"
                        placeholder="Image URL (https://...)"
                        disabled={!!formData.imageFile}
                      />
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-500">or</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                          className="file-upload-input text-sm border border-gray-300 rounded px-2 py-1 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          id="image-upload"
                        />
                      </div>
                      {formData.imageFile && (
                        <div className="mt-2 p-2 bg-green-50 border border-green-200 rounded text-sm text-green-700">
                          📁 {formData.imageFile.name} ({(formData.imageFile.size / 1024 / 1024).toFixed(2)} MB)
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex gap-3 pt-6 border-t border-gray-200">
                <button
                  type="submit"
                  className="create-post-btn bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded font-medium transition-colors"
                >
                  Create Post
                </button>
                <button
                  type="button"
                  onClick={resetForm}
                  className="cancel-btn bg-gray-300 hover:bg-gray-400 text-gray-700 px-4 py-2 rounded font-medium transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Posts List */}
        <div className="posts-card rounded-2xl overflow-hidden">
          <div className="posts-header px-8 py-6">
            <h2 className="text-2xl font-bold text-gray-900">All Posts ({posts.length})</h2>
          </div>

          {loading ? (
            <div className="p-16 text-center text-gray-500">
              <div className="loading-spinner inline-block w-8 h-8 border-4 border-gray-300 border-t-blue-500 rounded-full mb-4"></div>
              <p className="text-lg">Loading posts...</p>
            </div>
          ) : posts.length === 0 ? (
            <div className="p-16 text-center text-gray-500">
              <div className="text-6xl mb-4">📝</div>
              <p className="text-2xl font-semibold mb-2">No posts yet</p>
              <p className="text-lg">Create your first post!</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {posts.map((post) => (
                <div key={post.id} className="post-item p-8">
                  <div className="flex items-start justify-between gap-6">
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-gray-900 mb-3 hover:text-blue-700 transition-colors cursor-pointer">
                        {post.title}
                      </h3>
                      {post.excerpt && (
                        <p className="text-lg text-gray-700 mb-4 leading-relaxed">
                          {post.excerpt.length > 150 ? `${post.excerpt.substring(0, 150)}...` : post.excerpt}
                        </p>
                      )}
                      <div className="flex items-center gap-6 text-base text-gray-600">
                        {post.category && (
                          <span className="category-badge px-4 py-2 rounded-full text-sm font-medium">
                            {post.category}
                          </span>
                        )}
                        {post.readTime && (
                          <span className="flex items-center gap-2">
                            <span className="text-gray-400">⏱️</span>
                            {post.readTime}
                          </span>
                        )}
                        <span className="flex items-center gap-2 text-gray-500">
                          <span className="text-gray-400">📅</span>
                          {new Date(post.createdAt).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric'
                          })}
                        </span>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <button
                        onClick={() => handleEdit(post)}
                        className="edit-button p-3 rounded-xl shadow-lg"
                        title="Edit post"
                      >
                        <Edit size={22} />
                      </button>
                      <button
                        onClick={() => handleDelete(post.id)}
                        className="delete-button p-3 rounded-xl shadow-lg"
                        title="Delete post"
                      >
                        <Trash2 size={22} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
