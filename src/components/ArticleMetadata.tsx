import { User, Calendar, Clock } from "lucide-react";

export function ArticleMetadata() {
  return (
    <div className="flex flex-wrap items-center gap-6 py-6 border-b border-gray-200">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white">
          <User size={24} />
        </div>
        <div>
          <p className="text-gray-900">Sarah Johnson</p>
          <p className="text-gray-500 text-sm">Marketing Expert</p>
        </div>
      </div>
      <div className="flex items-center gap-2 text-gray-600">
        <Calendar size={18} />
        <span>December 9, 2025</span>
      </div>
      <div className="flex items-center gap-2 text-gray-600">
        <Clock size={18} />
        <span>8 min read</span>
      </div>
    </div>
  );
}
