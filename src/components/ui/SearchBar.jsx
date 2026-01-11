import { useState, useEffect, useRef } from 'react';
import Icon from '../AppIcon';


const SearchBar = ({ 
  onSearch, 
  placeholder = 'Search cheat sheets... (⌘K)',
  className = '',
  autoFocus = false 
}) => {
  const [query, setQuery] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e?.metaKey || e?.ctrlKey) && e?.key === 'k') {
        e?.preventDefault();
        setIsExpanded(true);
        setTimeout(() => inputRef?.current?.focus(), 100);
      }

      if (e?.key === 'Escape' && isExpanded) {
        setIsExpanded(false);
        setQuery('');
        inputRef?.current?.blur();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isExpanded]);

  const handleChange = (e) => {
    const value = e?.target?.value;
    setQuery(value);
    onSearch?.(value);
  };

  const handleClear = () => {
    setQuery('');
    onSearch?.('');
    inputRef?.current?.focus();
  };

  const handleFocus = () => {
    setIsExpanded(true);
  };

  const handleBlur = () => {
    if (!query) {
      setIsExpanded(false);
    }
  };

  return (
    <div className={`relative ${className}`}>
      <div className={`
        relative flex items-center transition-all duration-250 ease-out
        ${isExpanded ? 'w-full md:w-96' : 'w-full md:w-72'}
      `}>
        <div className="absolute left-3 pointer-events-none">
          <Icon name="Search" size={18} className="text-muted-foreground" />
        </div>
        
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          placeholder={placeholder}
          autoFocus={autoFocus}
          className="
            w-full h-12 pl-10 pr-20
            bg-muted border border-input
            rounded-md
            text-sm text-foreground placeholder:text-muted-foreground
            transition-base
            focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2
            focus:bg-card
          "
        />

        <div className="absolute right-2 flex items-center gap-1">
          {query && (
            <button
              type="button"
              onClick={handleClear}
              className="
                p-1.5 rounded-sm
                text-muted-foreground hover:text-foreground
                hover:bg-muted
                transition-base
                focus:outline-none focus:ring-2 focus:ring-ring
              "
              aria-label="Clear search"
            >
              <Icon name="X" size={16} />
            </button>
          )}
          
          <kbd className="
            hidden md:inline-flex items-center gap-1
            px-2 py-1
            text-xs font-caption font-medium
            text-muted-foreground
            bg-muted border border-input
            rounded
          ">
            <span className="text-xs">⌘</span>K
          </kbd>
        </div>
      </div>

      {isExpanded && query && (
        <div className="
          absolute top-full left-0 right-0 mt-2
          bg-card border border-input
          rounded-md shadow-lg
          max-h-96 overflow-y-auto scrollbar-thin
          z-50
          animate-slide-in-from-top
        ">
          <div className="p-2">
            <p className="px-3 py-2 text-sm text-muted-foreground">
              Search results will appear here...
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchBar;