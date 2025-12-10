import { BrowserRouter, Routes, Route, Link, useLocation, useNavigate } from "react-router-dom";
import { BlogList } from "./components/BlogList";
import { SimpleBlogPost } from "./components/SimpleBlogPost";
import { AdminPanel } from "./components/AdminPanel";

function Navigation() {
  const location = useLocation();

  return (
    <nav className="bg-blue-600 text-white">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link to="/" className="text-xl hover:text-blue-100 transition-colors">
              FreelanceHub
            </Link>
            <div className="flex gap-4">
              <Link
                to="/"
                className={`px-4 py-2 rounded-lg transition-colors ${
                  location.pathname === "/"
                    ? "bg-white text-blue-600"
                    : "hover:bg-blue-700"
                }`}
              >
                Blog
              </Link>
              <Link
                to="/admin"
                className={`px-4 py-2 rounded-lg transition-colors ${
                  location.pathname === "/admin"
                    ? "bg-white text-blue-600"
                    : "hover:bg-blue-700"
                }`}
              >
                Admin
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

function AppContent() {
  const navigate = useNavigate();

  const handleSelectPost = (post: { id: string }) => {
    // Store selected post in localStorage and navigate to post page
    localStorage.setItem('selectedPost', JSON.stringify(post));
    navigate('/post');
  };

  const handleBackToList = () => {
    navigate('/');
  };

  return (
    <>
      <Navigation />

      {/* Page Content */}
      <Routes>
        <Route path="/" element={
          <BlogList onSelectPost={handleSelectPost} />
        } />
        <Route path="/post" element={
          <SimpleBlogPost onBack={handleBackToList} />
        } />
        <Route path="/admin" element={<AdminPanel />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div>
        <AppContent />
      </div>
    </BrowserRouter>
  );
}
