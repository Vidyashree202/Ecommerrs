
import React from 'react';
import { ChevronRight } from 'lucide-react';

interface BreadcrumbsProps {
  items: string[];
  onNavigate?: (page: string) => void;
}

const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items, onNavigate }) => {
  const handleNavigate = (e: React.MouseEvent, item: string) => {
    e.preventDefault();
    if (!onNavigate) return;

    const lowerItem = item.toLowerCase();
    if (lowerItem === 'home') onNavigate('home');
    else if (lowerItem === 'shop') onNavigate('shop');
    else if (lowerItem === 'categories') onNavigate('categories');
    else if (lowerItem === 'contact us') onNavigate('contact');
  };

  return (
    <nav className="flex items-center space-x-2 text-[11px] font-bold uppercase tracking-widest text-gray-400 mb-8">
      {items.map((item, index) => (
        <React.Fragment key={`${item}-${index}`}>
          <button 
            onClick={(e) => handleNavigate(e, item)}
            className={`transition-colors uppercase tracking-widest ${
              index === items.length - 1 ? 'text-gray-900 cursor-default' : 'hover:text-black'
            }`}
            disabled={index === items.length - 1}
          >
            {item}
          </button>
          {index < items.length - 1 && <ChevronRight className="w-3 h-3 flex-shrink-0" />}
        </React.Fragment>
      ))}
    </nav>
  );
};

export default Breadcrumbs;
