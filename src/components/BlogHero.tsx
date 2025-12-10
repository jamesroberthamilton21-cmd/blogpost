import { ImageWithFallback } from "./figma/ImageWithFallback";

export function BlogHero() {
  return (
    <div className="bg-gradient-to-br from-blue-50 to-purple-50 py-16">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-8">
          <div className="inline-block px-4 py-1 bg-blue-100 text-blue-700 rounded-full mb-4">
            Featured Article
          </div>
          <h1 className="mb-4 text-gray-900">
            Why Digital Marketplaces Are the Future for Freelancers & Small Businesses
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover how freelancing platforms are revolutionizing the way businesses hire talent and how freelancers build their careers in the digital economy.
          </p>
        </div>
        <div className="rounded-2xl overflow-hidden shadow-xl">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1628763448616-5d81ad40b1fc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVlbGFuY2VyJTIwd29ya2luZyUyMGxhcHRvcHxlbnwxfHx8fDE3NjUyODUzMTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Freelancer working on laptop"
            className="w-full h-96 object-cover"
          />
        </div>
      </div>
    </div>
  );
}
