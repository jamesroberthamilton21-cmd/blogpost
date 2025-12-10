import { TrendingUp, Folder, Clock, Mail, ArrowRight } from "lucide-react";
import { useState } from "react";

export function BlogSidebar() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const popularPosts = [
    { title: "10 Skills Every Freelancer Needs in 2025", date: "Dec 5, 2025", readTime: "5 min" },
    { title: "How to Price Your Services Competitively", date: "Dec 1, 2025", readTime: "6 min" },
    { title: "Building a Winning Freelance Portfolio", date: "Nov 28, 2025", readTime: "7 min" },
    { title: "Client Communication Best Practices", date: "Nov 24, 2025", readTime: "4 min" }
  ];

  const categories = [
    { name: "Freelancing Tips", count: 24 },
    { name: "Platform Updates", count: 18 },
    { name: "Success Stories", count: 32 },
    { name: "Industry Insights", count: 15 },
    { name: "Getting Started", count: 28 }
  ];

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => {
        setEmail("");
        setSubscribed(false);
      }, 3000);
    }
  };

  return (
    <div className="space-y-8">
      {/* Newsletter Signup */}
      <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl p-6 text-white">
        <div className="flex items-center gap-2 mb-3">
          <Mail size={24} />
          <h3 className="text-white">Newsletter</h3>
        </div>
        <p className="text-blue-100 mb-4">
          Get weekly insights, tips, and success stories delivered to your inbox.
        </p>
        {!subscribed ? (
          <form onSubmit={handleSubscribe} className="space-y-3">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 rounded-lg text-gray-900 placeholder-gray-500"
              required
            />
            <button
              type="submit"
              className="w-full bg-white text-blue-600 px-4 py-2 rounded-lg hover:bg-blue-50 transition-colors flex items-center justify-center gap-2"
            >
              Subscribe
              <ArrowRight size={18} />
            </button>
          </form>
        ) : (
          <div className="bg-white/20 rounded-lg p-3 text-center">
            ✓ Successfully subscribed!
          </div>
        )}
      </div>

      {/* Popular Posts */}
      <div className="bg-white rounded-xl p-6 border border-gray-200">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="text-orange-600" size={24} />
          <h3 className="text-gray-900">Popular Posts</h3>
        </div>
        <div className="space-y-4">
          {popularPosts.map((post, index) => (
            <div key={index} className="pb-4 border-b border-gray-100 last:border-0 last:pb-0">
              <a href="#" className="hover:text-blue-600 transition-colors">
                <p className="text-gray-900 mb-2">{post.title}</p>
              </a>
              <div className="flex items-center gap-3 text-sm text-gray-500">
                <span>{post.date}</span>
                <span>•</span>
                <div className="flex items-center gap-1">
                  <Clock size={14} />
                  <span>{post.readTime}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Categories */}
      <div className="bg-white rounded-xl p-6 border border-gray-200">
        <div className="flex items-center gap-2 mb-4">
          <Folder className="text-blue-600" size={24} />
          <h3 className="text-gray-900">Categories</h3>
        </div>
        <div className="space-y-2">
          {categories.map((category, index) => (
            <a
              key={index}
              href="#"
              className="flex items-center justify-between py-2 px-3 rounded-lg hover:bg-gray-50 transition-colors group"
            >
              <span className="text-gray-700 group-hover:text-blue-600">{category.name}</span>
              <span className="text-gray-400 text-sm">{category.count}</span>
            </a>
          ))}
        </div>
      </div>

      {/* Recent Articles */}
      <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
        <h3 className="text-gray-900 mb-3">Stay Updated</h3>
        <p className="text-gray-600 mb-4">
          New articles published every week covering the latest trends in freelancing and digital marketplaces.
        </p>
        <a
          href="#"
          className="inline-flex items-center gap-2 text-green-700 hover:text-green-800 transition-colors"
        >
          View all articles
          <ArrowRight size={16} />
        </a>
      </div>
    </div>
  );
}
