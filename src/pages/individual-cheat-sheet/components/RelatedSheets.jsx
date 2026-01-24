import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const RelatedSheets = ({ currentCategory, currentId }) => {
  // Mock data for related sheets - in a real app, this would come from props or API
  const allSheets = [
    {
      id: 'python-basics',
      title: 'Python Basics',
      category: 'Python',
      categoryColor: 'bg-blue-500/10 text-blue-600 border-blue-500/20',
      description: 'Essential Python syntax and data structures',
    },
    {
      id: 'javascript-basics',
      title: 'JavaScript Essentials',
      category: 'JavaScript',
      categoryColor: 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20',
      description: 'Modern JavaScript features and patterns',
    },
    {
      id: 'react-basics',
      title: 'React & Hooks',
      category: 'React',
      categoryColor: 'bg-cyan-500/10 text-cyan-600 border-cyan-500/20',
      description: 'React components and hooks',
    },
    {
      id: 'css-basics',
      title: 'CSS Fundamentals',
      category: 'CSS',
      categoryColor: 'bg-purple-500/10 text-purple-600 border-purple-500/20',
      description: 'Modern CSS layout and styling',
    },
  ];

  // Filter related sheets (same category, different ID)
  const relatedSheets = allSheets.filter(
    sheet => sheet.category === currentCategory && sheet.id !== currentId
  );

  // If no related sheets in same category, show popular sheets from other categories
  const suggestedSheets = relatedSheets.length > 0 
    ? relatedSheets 
    : allSheets.filter(sheet => sheet.id !== currentId).slice(0, 3);

  if (suggestedSheets.length === 0) {
    return null;
  }

  return (
    <div className="mt-8">
      <h3 className="text-lg font-semibold text-foreground mb-4">
        {relatedSheets.length > 0 ? 'Related Cheat Sheets' : 'Popular Cheat Sheets'}
      </h3>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {suggestedSheets.map((sheet) => (
          <Link
            key={sheet.id}
            to={`/cheat-sheet/${sheet.id}`}
            className="group block p-4 bg-card border border-input rounded-lg hover:border-primary/50 transition-all duration-200"
          >
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Icon name="FileText" size={18} className="text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-medium text-foreground group-hover:text-primary transition-colors line-clamp-1">
                  {sheet.title}
                </h4>
                <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                  {sheet.description}
                </p>
                <span className={`inline-block mt-2 px-2 py-1 text-xs font-medium border rounded ${sheet.categoryColor}`}>
                  {sheet.category}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default RelatedSheets;