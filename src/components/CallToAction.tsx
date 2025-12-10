import { Rocket, Search, ArrowRight } from "lucide-react";

export function CallToAction() {
  return (
    <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 py-16 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-white mb-4">
          Ready to Start Your Freelancing Journey?
        </h2>
        <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
          Join thousands of successful freelancers and businesses on our platform. Whether you want to sell your services or hire expert talent, we've got you covered.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button className="bg-white text-blue-600 px-8 py-4 rounded-lg hover:bg-blue-50 transition-all hover:scale-105 flex items-center gap-2 shadow-lg">
            <Rocket size={20} />
            Create Your First Gig
            <ArrowRight size={18} />
          </button>
          <button className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg hover:bg-white/10 transition-all hover:scale-105 flex items-center gap-2">
            <Search size={20} />
            Browse Digital Services
          </button>
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-8 text-white/90">
          <div className="flex flex-col items-center">
            <p className="text-3xl mb-1">50K+</p>
            <p className="text-blue-200 text-sm">Active Freelancers</p>
          </div>
          <div className="flex flex-col items-center">
            <p className="text-3xl mb-1">1M+</p>
            <p className="text-blue-200 text-sm">Projects Completed</p>
          </div>
          <div className="flex flex-col items-center">
            <p className="text-3xl mb-1">4.9/5</p>
            <p className="text-blue-200 text-sm">Average Rating</p>
          </div>
        </div>
      </div>
    </div>
  );
}
