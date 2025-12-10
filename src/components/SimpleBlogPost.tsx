import { useState, useEffect } from "react";
import { Calendar, Clock, ArrowLeft } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface SimpleBlogPostProps {
  onBack: () => void;
}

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

export function SimpleBlogPost({ onBack }: SimpleBlogPostProps) {
  const [post, setPost] = useState<BlogPost | null>(null);

  useEffect(() => {
    // Load the selected post from localStorage
    const selectedPost = localStorage.getItem('selectedPost');
    if (selectedPost) {
      try {
        const parsedPost = JSON.parse(selectedPost);
        setPost(parsedPost);
      } catch (error) {
        console.error('Error parsing selected post:', error);
      }
    }
  }, []);

  if (!post) {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-white border-b border-gray-200">
          <div className="max-w-4xl mx-auto px-6 py-4">
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft size={20} />
              Back to Blog
            </button>
          </div>
        </header>
        <div className="max-w-4xl mx-auto px-6 py-12 text-center">
          <p>Loading post...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft size={20} />
            Back to Blog
          </button>
        </div>
      </header>

      {/* Article */}
      <article className="max-w-4xl mx-auto px-6 py-12">
        {/* Title & Meta */}
        <div className="mb-8">
          <h1 className="text-gray-900 mb-4">
            {post.title}
          </h1>
          <div className="flex items-center gap-6 text-gray-600">
            <div className="flex items-center gap-2">
              <Calendar size={18} />
              <span>{new Date(post.createdAt).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={18} />
              <span>{post.readTime || '5 min read'}</span>
            </div>
            {post.category && (
              <div className="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                {post.category}
              </div>
            )}
          </div>
        </div>

        {/* Featured Image */}
        {post.image && (
          <div className="mb-8 rounded-xl overflow-hidden">
            <ImageWithFallback
              src={post.image}
              alt={post.title}
              className="w-full h-96 object-cover"
            />
          </div>
        )}

        {/* Content */}
        <div className="prose prose-lg max-w-none">
          {post.excerpt && (
            <p className="text-xl text-gray-700 mb-8 leading-relaxed">
              {post.excerpt}
            </p>
          )}

          {post.content ? (
            <div className="whitespace-pre-wrap text-gray-800 leading-relaxed">
              {post.content}
            </div>
          ) : (
            <div className="text-gray-600 italic">
              No full content available for this post.
            </div>
          )}
        </div>
      </article>
    </div>
  );
}
