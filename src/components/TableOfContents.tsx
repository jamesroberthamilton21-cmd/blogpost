import { List } from "lucide-react";

export function TableOfContents() {
  const sections = [
    "How Digital Marketplaces Work",
    "Benefits for Buyers",
    "Benefits for Sellers",
    "Popular Services to Sell",
    "Tips for New Freelancers",
    "Why Choose Our Platform"
  ];

  const scrollToSection = (sectionName: string) => {
    const id = sectionName.toLowerCase().replace(/\s+/g, '-');
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="bg-blue-50 rounded-xl p-6 mb-8">
      <div className="flex items-center gap-2 mb-4">
        <List className="text-blue-600" size={24} />
        <h3 className="text-gray-900">Table of Contents</h3>
      </div>
      <ul className="space-y-2">
        {sections.map((section, index) => (
          <li key={index}>
            <button
              onClick={() => scrollToSection(section)}
              className="text-blue-600 hover:text-blue-800 hover:underline text-left transition-colors"
            >
              {index + 1}. {section}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
