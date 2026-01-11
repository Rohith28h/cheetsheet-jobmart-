import { useState } from 'react';
import Icon from '../AppIcon';

const CategoryFilter = ({ 
  onFilterChange,
  className = '' 
}) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isOpen, setIsOpen] = useState(false);

  const categories = [
    { id: 'all', label: 'All Categories', icon: 'LayoutGrid' },
    { id: 'javascript', label: 'JavaScript', icon: 'Code2' },
    { id: 'python', label: 'Python', icon: 'FileCode' },
    { id: 'react', label: 'React', icon: 'Component' },
    { id: 'css', label: 'CSS', icon: 'Palette' },
    { id: 'html', label: 'HTML & CSS3', icon: 'Code' },
    { id: 'canvas', label: 'HTML Canvas', icon: 'Image' },
    { id: 'php', label: 'PHP', icon: 'Code2' },
    { id: 'c', label: 'C', icon: 'FileCode' },
    { id: 'csharp', label: 'C#', icon: 'FileCode' },
    { id: 'kotlin', label: 'Kotlin', icon: 'Code2' },
    { id: 'rust', label: 'Rust', icon: 'Zap' },
    { id: 'swift', label: 'Swift', icon: 'Smartphone' },
    { id: 'bash', label: 'Bash', icon: 'Terminal' },
    { id: 'powershell', label: 'PowerShell', icon: 'Terminal' },
    { id: 'markdown', label: 'Markdown', icon: 'FileText' },
    { id: 'json', label: 'JSON', icon: 'Braces' },
    { id: 'latex', label: 'LaTeX', icon: 'FileText' },
    { id: 'matlab', label: 'MATLAB', icon: 'Calculator' },
    { id: 'sass', label: 'Sass', icon: 'Palette' },
    { id: 'jquery', label: 'jQuery', icon: 'Code2' },
    { id: 'ruby', label: 'Ruby', icon: 'Gem' },
    { id: 'flask', label: 'Flask', icon: 'Server' },
    { id: 'django', label: 'Django', icon: 'Server' },
    { id: 'fastapi', label: 'FastAPI', icon: 'Zap' },
    { id: 'selenium', label: 'Selenium', icon: 'Bot' },
    { id: 'kubernetes', label: 'Kubernetes', icon: 'Container' },
    { id: 'terraform', label: 'Terraform', icon: 'Settings' },
    { id: 'mysql', label: 'MySQL', icon: 'Database' },
    { id: 'postgresql', label: 'PostgreSQL', icon: 'Database' },
    { id: 'mongodb', label: 'MongoDB', icon: 'Database' },
    { id: 'redis', label: 'Redis', icon: 'Database' },
    { id: 'neo4j', label: 'Neo4j', icon: 'Network' },
    { id: 'git', label: 'Git', icon: 'GitBranch' },
    { id: 'docker', label: 'Docker', icon: 'Container' },
    { id: 'sql', label: 'SQL', icon: 'Database' },
    { id: 'terminal', label: 'Terminal', icon: 'Terminal' },
  ];

  const handleCategorySelect = (categoryId) => {
    setSelectedCategory(categoryId);
    setIsOpen(false);
    onFilterChange?.(categoryId);
  };

  const selectedCategoryData = categories?.find(cat => cat?.id === selectedCategory);

  return (
    <div className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="
          flex items-center gap-2
          h-12 px-4
          bg-card border border-input
          rounded-md
          text-sm font-medium text-foreground
          transition-base
          hover:bg-muted
          focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2
          md:hidden
        "
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        <Icon name={selectedCategoryData?.icon || 'LayoutGrid'} size={18} />
        <span>{selectedCategoryData?.label}</span>
        <Icon 
          name="ChevronDown" 
          size={16} 
          className={`ml-auto transition-transform ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>
      <div className="hidden md:flex items-center gap-2 flex-wrap">
        {categories?.map((category) => (
          <button
            key={category?.id}
            type="button"
            onClick={() => handleCategorySelect(category?.id)}
            className={`
              flex items-center gap-2
              px-4 py-2
              rounded-md
              text-sm font-medium
              transition-base
              focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2
              ${selectedCategory === category?.id
                ? 'bg-primary text-primary-foreground shadow-sm'
                : 'bg-card text-foreground border border-input hover:bg-muted'
              }
            `}
          >
            <Icon name={category?.icon} size={16} />
            <span>{category?.label}</span>
          </button>
        ))}
      </div>
      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-40 md:hidden"
            onClick={() => setIsOpen(false)}
            aria-hidden="true"
          />
          
          <div className="
            absolute top-full left-0 right-0 mt-2
            bg-card border border-input
            rounded-md shadow-lg
            z-50
            md:hidden
            animate-slide-in-from-top
          ">
            <div className="p-2 max-h-80 overflow-y-auto scrollbar-thin">
              {categories?.map((category) => (
                <button
                  key={category?.id}
                  type="button"
                  onClick={() => handleCategorySelect(category?.id)}
                  className={`
                    w-full flex items-center gap-3
                    px-3 py-2.5
                    rounded-sm
                    text-sm font-medium text-left
                    transition-base
                    ${selectedCategory === category?.id
                      ? 'bg-primary text-primary-foreground'
                      : 'text-foreground hover:bg-muted'
                    }
                  `}
                >
                  <Icon name={category?.icon} size={18} />
                  <span>{category?.label}</span>
                  {selectedCategory === category?.id && (
                    <Icon name="Check" size={16} className="ml-auto" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default CategoryFilter;