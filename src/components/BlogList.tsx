import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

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

interface DisplayPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  image: string;
  readTime: string;
  date: string;
}

interface BlogListProps {
  onSelectPost: (post: DisplayPost) => void;
}

export function BlogList({ onSelectPost }: BlogListProps) {
  const [blogPosts, setBlogPosts] = useState<DisplayPost[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch posts from the same API as AdminPanel
  const API_URL = `http://localhost:3003/make-server-525a2ea1`;

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const response = await fetch(`${API_URL}/posts`);
      const data = await response.json();
      if (response.ok) {
        // Map API data to display format
        const mappedPosts: DisplayPost[] = data.posts.map((post: BlogPost) => ({
          id: post.id,
          title: post.title,
          excerpt: post.excerpt,
          content: post.content,
          category: post.category,
          image: post.image,
          readTime: post.readTime,
          date: new Date(post.createdAt).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
          })
        }));
        setBlogPosts(mappedPosts);
      } else {
        console.error("Failed to fetch posts:", data);
        // Fall back to default posts (convert id to string)
        setBlogPosts(defaultPosts.map(post => ({ ...post, id: post.id.toString() })));
      }
    } catch (error) {
      console.error("Error fetching posts:", error);
      // Fall back to default posts (convert id to string)
      setBlogPosts(defaultPosts.map(post => ({ ...post, id: post.id.toString() })));
    } finally {
      setLoading(false);
    }
  };

  // Default blog posts in case API is not available
  const defaultPosts = [
    {
      id: 1,
      title: "Why Digital Marketplaces Are the Future for Freelancers & Small Businesses",
      excerpt: "Discover how freelancing platforms are revolutionizing the way businesses hire talent and how freelancers build their careers.",
      content: "Full content for this article would be available when connected to a live backend.",
      image: "https://images.unsplash.com/photo-1628763448616-5d81ad40b1fc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVlbGFuY2VyJTIwd29ya2luZyUyMGxhcHRvcHxlbnwxfHx8fDE3NjUyODUzMTZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      date: "December 9, 2025",
      readTime: "8 min",
      category: "Industry Insights"
    },
    {
      id: 2,
      title: "10 Skills Every Freelancer Needs in 2025",
      excerpt: "Stay competitive in the freelancing world by mastering these essential skills that clients are looking for.",
      content: "Full content for this article would be available when connected to a live backend.",
      image: "https://images.unsplash.com/photo-1682336869523-2c6859f781cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwbWFya2V0aW5nJTIwd29ya3NwYWNlfGVufDF8fHx8MTc2NTI1NjkwOXww&ixlib=rb-4.1.0&q=80&w=1080",
      date: "December 5, 2025",
      readTime: "5 min",
      category: "Freelancing Tips"
    },
    {
      id: 3,
      title: "How to Price Your Services Competitively",
      excerpt: "Learn the strategies to price your freelance services to attract clients while earning what you deserve.",
      content: "Full content for this article would be available when connected to a live backend.",
      image: "https://images.unsplash.com/photo-1546514714-df0ccc50d7bf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVlbGFuY2UlMjBkZXNpZ25lciUyMG9mZmljZXxlbnwxfHx8fDE3NjUyODU4OTl8MA&ixlib=rb-4.1.0&q=80&w=1080",
      date: "December 1, 2025",
      readTime: "6 min",
      category: "Freelancing Tips"
    },
    {
      id: 4,
      title: "Building a Winning Freelance Portfolio",
      excerpt: "Your portfolio is your best marketing tool. Here's how to create one that stands out and wins clients.",
      content: "Full content for this article would be available when connected to a live backend.",
      image: "https://images.unsplash.com/photo-1649694902456-7102b1b8b8e0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvbmxpbmUlMjBidXNpbmVzcyUyMGxhcHRvcHxlbnwxfHx8fDE3NjUyODU1NjJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      date: "November 28, 2025",
      readTime: "7 min",
      category: "Getting Started"
    },
    {
      id: 5,
      title: "Client Communication Best Practices",
      excerpt: "Master the art of client communication to build long-lasting relationships and get more repeat business.",
      content: "Full content for this article would be available when connected to a live backend.",
      image: "https://images.unsplash.com/photo-1628763448616-5d81ad40b1fc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVlbGFuY2VyJTIwd29ya2luZyUyMGxhcHRvcHxlbnwxfHx8fDE3NjUyODUzMTZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      date: "November 24, 2025",
      readTime: "4 min",
      category: "Freelancing Tips"
    },
    {
      id: 6,
      title: "Success Story: From Zero to $10K Monthly Income",
      excerpt: "Meet Jane, who built a thriving freelance business on our platform in just 6 months.",
      content: "Full content for this article would be available when connected to a live backend.",
      image: "https://images.unsplash.com/photo-1682336869523-2c6859f781cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVlbGFsJTIwbWFya2V0aW5nJTIwd29ya3NwYWNlfGVufDF8fHx8MTc2NTI1NjkwOXww&ixlib=rb-4.1.0&q=80&w=1080",
      date: "November 20, 2025",
      readTime: "10 min",
      category: "Success Stories"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-8">
          <h1 className="text-gray-900 mb-2">Blog</h1>
          <p className="text-gray-600">
            Insights, tips, and success stories from the freelancing world
          </p>
        </div>
      </header>

      {/* Blog Grid */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <article
              key={post.id}
              className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => onSelectPost(post)}
            >
              <ImageWithFallback
                src={post.image}
                alt={post.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <div className="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm mb-3">
                  {post.category}
                </div>
                <h3 className="text-gray-900 mb-3">
                  {post.title}
                </h3>
                <p className="text-gray-600 mb-4">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <Calendar size={16} />
                      <span>{post.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock size={16} />
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                  <ArrowRight size={18} className="text-blue-600" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
