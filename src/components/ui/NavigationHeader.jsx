import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../AppIcon';
import SearchBar from './SearchBar';
import CategoryFilter from './CategoryFilter';

const NavigationHeader = ({ onSearch, onCategoryFilter }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement?.classList?.toggle('dark');
  };

  const handleSearch = (query) => {
    onSearch?.(query);
  };

  const handleCategoryFilter = (categoryId) => {
    onCategoryFilter?.(categoryId);
  };

  return (
    <header className="sticky top-0 z-30 w-full bg-card border-b border-input shadow-sm">
      <div className="container mx-auto">
        <div className="flex items-center justify-between h-16 gap-4">
          <Link 
            to="/home-dashboard" 
            className="
              flex items-center gap-3
              transition-base hover-lift
              focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2
              rounded-sm
            "
          >
            <div className="
              flex items-center justify-center
              w-10 h-10
              bg-primary/10
              rounded-md
              transition-base
            ">
              <Icon name="Code2" size={24} className="text-primary" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-lg font-mono font-semibold text-foreground leading-none">
                CheatSheets Hub
              </h1>
              <p className="text-xs font-caption text-muted-foreground mt-0.5">
                Quick Reference for Developers
              </p>
            </div>
          </Link>

          <div className="flex-1 max-w-2xl mx-4">
            <SearchBar 
              onSearch={handleSearch}
              placeholder="Search cheat sheets... (⌘K)"
            />
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleDarkMode}
              className="
                flex items-center justify-center
                w-10 h-10
                rounded-md
                text-foreground
                transition-base
                hover:bg-muted
                focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2
              "
              aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              <Icon name={isDarkMode ? 'Sun' : 'Moon'} size={20} />
            </button>

            <Link
              to="/home-dashboard"
              className="
                hidden md:flex items-center gap-2
                px-4 h-10
                bg-primary text-primary-foreground
                rounded-md
                text-sm font-medium
                transition-base
                hover:bg-primary/90
                focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2
                press-scale
              "
            >
              <Icon name="Home" size={18} />
              <span>Home</span>
            </Link>
          </div>
        </div>

        <div className="py-3 border-t border-input">
          <CategoryFilter onFilterChange={handleCategoryFilter} />
        </div>
      </div>
    </header>
  );
};

export default NavigationHeader;