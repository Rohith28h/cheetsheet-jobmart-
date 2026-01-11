import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const TopCheatSheetCard = ({ sheet }) => {
  const [isHovered, setIsHovered] = useState(false);

  const getCategoryColor = (category) => {
    const colors = {
      'JavaScript': 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20',
      'Python': 'bg-blue-500/10 text-blue-600 border-blue-500/20',
      'React': 'bg-cyan-500/10 text-cyan-600 border-cyan-500/20',
      'Git': 'bg-orange-500/10 text-orange-600 border-orange-500/20',
      'Docker': 'bg-blue-600/10 text-blue-700 border-blue-600/20',
      'CSS': 'bg-purple-500/10 text-purple-600 border-purple-500/20',
      'Node.js': 'bg-green-600/10 text-green-700 border-green-600/20',
      'TypeScript': 'bg-blue-700/10 text-blue-800 border-blue-700/20'
    };
    return colors?.[category] || 'bg-muted text-muted-foreground border-input';
  };

  const getSheetRoute = (category) => {
    const routeMap = {
      'JavaScript': 'javascript-basics',
      'Python': 'python-basics',
      'React': 'react-basics',
      'Git': 'git-basics',
      'Docker': 'docker-basics',
      'CSS': 'css-basics',
      'Node.js': 'nodejs-basics',
      'TypeScript': 'typescript-basics',
      'Java': 'java-basics',
      'C++': 'cpp-basics',
      'Go': 'go-basics'
    };
    return routeMap?.[category] || 'python-basics';
  };

  return (
    <Link
      to={`/individual-cheat-sheet-page/${getSheetRoute(sheet?.category)}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`
        group relative
        bg-card border border-input
        rounded-lg
        p-4 md:p-5
        transition-all duration-250
        hover:shadow-lg hover:border-primary/50
        hover:-translate-y-1
        cursor-pointer
        ${isHovered ? 'ring-2 ring-primary/20' : ''}
      `}
    >
      <div className="flex items-start gap-3 mb-3">
        <div className={`
          flex items-center justify-center
          w-10 h-10 md:w-12 md:h-12
          bg-primary/10
          rounded-md
          transition-all duration-250
          ${isHovered ? 'bg-primary/20 scale-110' : ''}
        `}>
          <Icon name="FileCode" size={20} className="text-primary" />
        </div>

        <div className="flex-1 min-w-0">
          <h4 className="text-base md:text-lg font-semibold text-foreground line-clamp-1 mb-1">
            {sheet?.title}
          </h4>
          <span className={`
            inline-block px-2 py-0.5
            text-xs font-medium
            border rounded
            ${getCategoryColor(sheet?.category)}
          `}>
            {sheet?.category}
          </span>
        </div>
      </div>
      <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
        {sheet?.description}
      </p>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <Icon name="Eye" size={14} className="text-muted-foreground" />
            <span className="text-xs text-muted-foreground whitespace-nowrap">
              {sheet?.views?.toLocaleString()} views
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <Icon name="Star" size={14} className="text-warning fill-warning" />
            <span className="text-xs text-muted-foreground whitespace-nowrap">
              {sheet?.rating}
            </span>
          </div>
        </div>

        <div className={`
          flex items-center gap-1.5
          text-xs text-muted-foreground
          transition-all duration-250
          ${isHovered ? 'text-primary' : ''}
        `}>
          <span>View</span>
          <Icon 
            name="ArrowRight" 
            size={14}
            className={`transition-transform duration-250 ${isHovered ? 'translate-x-1' : ''}`}
          />
        </div>
      </div>
      {sheet?.isUpdated && (
        <div className="absolute top-3 right-3">
          <span className="
            px-2 py-0.5
            bg-success/10 text-success
            border border-success/20
            text-xs font-medium
            rounded
          ">
            Updated
          </span>
        </div>
      )}
    </Link>
  );
};

export default TopCheatSheetCard;