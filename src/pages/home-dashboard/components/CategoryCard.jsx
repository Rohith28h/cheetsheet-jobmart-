import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const CategoryCard = ({ category }) => {
  const [isHovered, setIsHovered] = useState(false);

  const getIconForCategory = (categoryName) => {
    const iconMap = {
      'Python': 'FileCode',
      'JavaScript & ES6': 'Code2',
      'TypeScript': 'FileType',
      'React & Hooks': 'Component',
      'Node.js/Express': 'Server',
      'HTML & CSS3': 'Layout',
      'HTML Canvas': 'Paintbrush',
      'PHP & Laravel': 'Globe',
      'Java': 'Coffee',
      'C': 'Terminal',
      'C++': 'Cpu',
      'C#': 'Hash',
      'Go': 'Zap',
      'Rust': 'Shield',
      'Kotlin': 'Smartphone',
      'Swift': 'Apple',
      'Bash': 'Terminal',
      'PowerShell': 'Command',
      'Markdown': 'FileText',
      'JSON': 'Braces',
      'LaTeX': 'FileType2',
      'MATLAB': 'Calculator',
      'Sass': 'Palette',
      'jQuery': 'Code',
      'Ruby': 'Gem',
      'Unity Shader Graph': 'Box',
      'Flask': 'Flame',
      'Django': 'Database',
      'FastAPI': 'Rocket',
      'Selenium': 'Bug',
      'Git': 'GitBranch',
      'Docker': 'Container',
      'Kubernetes': 'Network',
      'Terraform': 'Cloud',
      'MySQL': 'Database',
      'PostgreSQL': 'Database',
      'MongoDB': 'Database',
      'Redis': 'Zap',
      'Neo4j': 'Network'
    };
    return iconMap?.[categoryName] || 'FileCode';
  };

  const getDifficultyColor = (level) => {
    const colors = {
      'Beginner': 'bg-success/10 text-success border-success/20',
      'Intermediate': 'bg-warning/10 text-warning border-warning/20',
      'Advanced': 'bg-error/10 text-error border-error/20'
    };
    return colors?.[level] || colors?.['Beginner'];
  };

  const getCategoryRoute = (categoryName) => {
    const routeMap = {
      'Python': 'python-basics',
      'JavaScript & ES6': 'javascript-basics',
      'TypeScript': 'typescript-basics',
      'React & Hooks': 'react-basics',
      'Node.js/Express': 'nodejs-basics',
      'Git': 'git-basics',
      'HTML & CSS3': 'html-css-basics',
      'HTML Canvas': 'html-canvas-basics',
      'PHP & Laravel': 'php-basics',
      'Docker': 'docker-basics',
      'Java': 'java-basics',
      'C': 'c-basics',
      'C++': 'cpp-basics',
      'C#': 'csharp-basics',
      'Go': 'go-basics',
      'Rust': 'rust-basics',
      'Kotlin': 'kotlin-basics',
      'Swift': 'swift-basics',
      'Bash': 'bash-basics',
      'PowerShell': 'powershell-basics',
      'Markdown': 'markdown-basics',
      'JSON': 'json-basics',
      'LaTeX': 'latex-basics',
      'MATLAB': 'matlab-basics',
      'Sass': 'sass-basics',
      'jQuery': 'jquery-basics',
      'Ruby': 'ruby-basics',
      'Flask': 'flask-basics',
      'Django': 'django-basics',
      'FastAPI': 'fastapi-basics',
      'Selenium': 'selenium-basics',
      'Kubernetes': 'kubernetes-basics',
      'Terraform': 'terraform-basics',
      'MySQL': 'mysql-basics',
      'PostgreSQL': 'postgresql-basics',
      'MongoDB': 'mongodb-basics',
      'Redis': 'redis-basics',
      'Neo4j': 'neo4j-basics'
    };
    return routeMap?.[categoryName] || 'python-basics';
  };

  return (
    <Link
      to={`/individual-cheat-sheet-page/${getCategoryRoute(category?.name)}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`
        group relative
        bg-card border border-input
        rounded-lg
        p-4 md:p-5 lg:p-6
        transition-all duration-250
        hover:shadow-md hover:border-primary/50
        hover:-translate-y-1
        cursor-pointer
        ${isHovered ? 'ring-2 ring-primary/20' : ''}
      `}
    >
      <div className="flex items-start gap-3 md:gap-4">
        <div className={`
          flex items-center justify-center
          w-10 h-10 md:w-12 md:h-12 lg:w-14 lg:h-14
          bg-primary/10
          rounded-md
          transition-all duration-250
          ${isHovered ? 'bg-primary/20 scale-110' : ''}
        `}>
          <Icon 
            name={getIconForCategory(category?.name)} 
            size={24}
            className="text-primary"
          />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="text-base md:text-lg font-semibold text-foreground line-clamp-1">
              {category?.name}
            </h3>
            {category?.difficulty && (
              <span className={`
                px-2 py-0.5
                text-xs font-medium
                border rounded
                whitespace-nowrap
                ${getDifficultyColor(category?.difficulty)}
              `}>
                {category?.difficulty}
              </span>
            )}
          </div>

          <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
            {category?.description}
          </p>

          <div className="flex items-center justify-between">
            {category?.isNew && (
              <span className="
                px-2 py-0.5
                bg-accent/10 text-accent
                border border-accent/20
                text-xs font-medium
                rounded
              ">
                New
              </span>
            )}
          </div>
        </div>
      </div>
      <div className={`
        absolute inset-0
        bg-gradient-to-br from-primary/5 to-transparent
        rounded-lg
        opacity-0 transition-opacity duration-250
        pointer-events-none
        ${isHovered ? 'opacity-100' : ''}
      `} />
    </Link>
  );
};

export default CategoryCard;