import { CheckCircle, TrendingUp, Zap, Shield, Globe, DollarSign } from "lucide-react";

export function BlogContent() {
  return (
    <article className="prose prose-lg max-w-none">
      <p>
        The gig economy has transformed the way we work, and digital marketplaces are at the forefront of this revolution. Whether you're a freelancer looking to sell services online or a business seeking affordable, global talent, freelancing platforms offer unprecedented opportunities for growth and success.
      </p>

      <h2 id="how-digital-marketplaces-work">How Digital Marketplaces Work</h2>
      <p>
        Digital marketplaces connect buyers and sellers in a seamless online environment. Here's how the process typically works:
      </p>
      <ul>
        <li><strong>Freelancers create profiles</strong> showcasing their skills, portfolio, and service offerings</li>
        <li><strong>Buyers browse services</strong> or post project requirements</li>
        <li><strong>Communication happens</strong> through secure messaging systems</li>
        <li><strong>Payments are processed</strong> safely through the platform</li>
        <li><strong>Reviews and ratings</strong> build trust and credibility</li>
      </ul>
      <p>
        This streamlined process eliminates traditional barriers to hiring and selling, making it easier than ever to do business globally.
      </p>

      <h2 id="benefits-for-buyers">Benefits for Buyers</h2>
      <p>
        Businesses and individuals hiring through freelancing websites enjoy numerous advantages:
      </p>
      <div className="grid gap-4 my-6 not-prose">
        <div className="flex gap-4 p-4 bg-green-50 rounded-lg border border-green-200">
          <Zap className="text-green-600 flex-shrink-0" size={24} />
          <div>
            <h4 className="font-semibold text-gray-900 mb-1">Fast Delivery</h4>
            <p className="text-gray-600 text-sm">Get your projects completed in days, not weeks. Many freelancers offer express delivery options.</p>
          </div>
        </div>
        <div className="flex gap-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <DollarSign className="text-blue-600 flex-shrink-0" size={24} />
          <div>
            <h4 className="font-semibold text-gray-900 mb-1">Affordable Pricing</h4>
            <p className="text-gray-600 text-sm">Find services at every price point. Competition ensures fair pricing and great value.</p>
          </div>
        </div>
        <div className="flex gap-4 p-4 bg-purple-50 rounded-lg border border-purple-200">
          <Globe className="text-purple-600 flex-shrink-0" size={24} />
          <div>
            <h4 className="font-semibold text-gray-900 mb-1">Global Talent Pool</h4>
            <p className="text-gray-600 text-sm">Access skilled professionals from around the world, each bringing unique expertise and perspectives.</p>
          </div>
        </div>
      </div>

      <h2 id="benefits-for-sellers">Benefits for Sellers</h2>
      <p>
        For freelancers and digital creators, marketplaces offer a path to financial independence and professional growth:
      </p>
      <ul>
        <li><strong>Passive income potential:</strong> Create digital products once and sell them repeatedly</li>
        <li><strong>Flexible schedule:</strong> Work when and where you want</li>
        <li><strong>Low startup costs:</strong> No need for expensive infrastructure or marketing budgets</li>
        <li><strong>Built-in audience:</strong> Platforms bring customers to you</li>
        <li><strong>Secure payments:</strong> Get paid on time with platform protection</li>
        <li><strong>Skill development:</strong> Work with diverse clients and expand your expertise</li>
      </ul>

      <h2 id="popular-services-to-sell">Popular Services to Sell</h2>
      <p>
        The variety of services available on digital marketplaces is staggering. Here are some of the most in-demand categories:
      </p>
      <div className="grid md:grid-cols-2 gap-4 my-6 not-prose">
        <div className="p-4 bg-gray-50 rounded-lg">
          <h4 className="font-semibold text-gray-900 mb-2">Creative Services</h4>
          <ul className="text-gray-600 text-sm space-y-1">
            <li>• Logo design & branding</li>
            <li>• Video editing & animation</li>
            <li>• Illustration & graphic design</li>
            <li>• Photography & image editing</li>
          </ul>
        </div>
        <div className="p-4 bg-gray-50 rounded-lg">
          <h4 className="font-semibold text-gray-900 mb-2">Digital Marketing</h4>
          <ul className="text-gray-600 text-sm space-y-1">
            <li>• Social media management</li>
            <li>• SEO optimization</li>
            <li>• Content writing & copywriting</li>
            <li>• Email marketing campaigns</li>
          </ul>
        </div>
        <div className="p-4 bg-gray-50 rounded-lg">
          <h4 className="font-semibold text-gray-900 mb-2">Tech & Programming</h4>
          <ul className="text-gray-600 text-sm space-y-1">
            <li>• Web development</li>
            <li>• Mobile app development</li>
            <li>• WordPress customization</li>
            <li>• Database management</li>
          </ul>
        </div>
        <div className="p-4 bg-gray-50 rounded-lg">
          <h4 className="font-semibold text-gray-900 mb-2">Business Services</h4>
          <ul className="text-gray-600 text-sm space-y-1">
            <li>• Virtual assistance</li>
            <li>• Data entry & research</li>
            <li>• Business consulting</li>
            <li>• Financial planning</li>
          </ul>
        </div>
      </div>

      <h2 id="tips-for-new-freelancers">Tips for New Freelancers</h2>
      <p>
        Starting your freelancing journey can be intimidating, but these tips will help you succeed:
      </p>
      <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 my-6 not-prose">
        <div className="space-y-3">
          <div className="flex gap-3">
            <CheckCircle className="text-yellow-600 flex-shrink-0" size={20} />
            <p className="text-gray-700"><strong>Start with competitive pricing</strong> to build your reputation and gather reviews</p>
          </div>
          <div className="flex gap-3">
            <CheckCircle className="text-yellow-600 flex-shrink-0" size={20} />
            <p className="text-gray-700"><strong>Create a compelling profile</strong> that highlights your unique skills and experience</p>
          </div>
          <div className="flex gap-3">
            <CheckCircle className="text-yellow-600 flex-shrink-0" size={20} />
            <p className="text-gray-700"><strong>Deliver exceptional work</strong> to earn positive reviews and repeat clients</p>
          </div>
          <div className="flex gap-3">
            <CheckCircle className="text-yellow-600 flex-shrink-0" size={20} />
            <p className="text-gray-700"><strong>Communicate clearly</strong> and respond promptly to build trust</p>
          </div>
          <div className="flex gap-3">
            <CheckCircle className="text-yellow-600 flex-shrink-0" size={20} />
            <p className="text-gray-700"><strong>Continuously improve</strong> your skills and stay updated with industry trends</p>
          </div>
        </div>
      </div>

      <h2 id="why-choose-our-platform">Why Choose Our Platform</h2>
      <p>
        Not all freelancing marketplaces are created equal. Our platform stands out with features designed for your success:
      </p>
      <div className="grid gap-4 my-6 not-prose">
        <div className="flex gap-4 items-start">
          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
            <Zap className="text-blue-600" size={20} />
          </div>
          <div>
            <h4 className="font-semibold text-gray-900">Fast Signup Process</h4>
            <p className="text-gray-600">Create your account and start selling in minutes, not hours.</p>
          </div>
        </div>
        <div className="flex gap-4 items-start">
          <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
            <Shield className="text-green-600" size={20} />
          </div>
          <div>
            <h4 className="font-semibold text-gray-900">Secure Payment System</h4>
            <p className="text-gray-600">Your earnings are protected with our escrow system and buyer protection policies.</p>
          </div>
        </div>
        <div className="flex gap-4 items-start">
          <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
            <TrendingUp className="text-purple-600" size={20} />
          </div>
          <div>
            <h4 className="font-semibold text-gray-900">Advanced Analytics</h4>
            <p className="text-gray-600">Track your performance, earnings, and growth with detailed insights and reports.</p>
          </div>
        </div>
      </div>

      <p>
        The future of work is here, and digital marketplaces are leading the way. Whether you're looking to hire expert talent or build a thriving freelance career, the opportunities are endless. Join thousands of successful freelancers and businesses who have already discovered the power of our platform.
      </p>
    </article>
  );
}
