import { useState, useEffect } from 'react';
import NavigationHeader from '../../components/ui/NavigationHeader';
import CategoryCard from './components/CategoryCard';
import TopCheatSheetCard from './components/TopCheatSheet';
import StatsSection from './components/StatsSection';
import Icon from '../../components/AppIcon';

const HomeDashboard = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [filteredCategories, setFilteredCategories] = useState([]);

  const categories = [
    {
      id: 1,
      name: "Python",
      description: "Comprehensive Python syntax, data structures, and common patterns for rapid development",
      difficulty: "Beginner",
      isNew: false
    },
    {
      id: 2,
      name: "JavaScript & ES6",
      description: "Modern JavaScript features, async patterns, and essential DOM manipulation techniques",
      difficulty: "Intermediate",
      isNew: false
    },
    {
      id: 3,
      name: "TypeScript",
      description: "Type annotations, interfaces, generics, and advanced TypeScript patterns",
      difficulty: "Intermediate",
      isNew: true
    },
    {
      id: 4,
      name: "React & Hooks",
      description: "React components, hooks, state management, and performance optimization strategies",
      difficulty: "Intermediate",
      isNew: false
    },
    {
      id: 5,
      name: "Node.js/Express",
      description: "Backend development with Node.js, Express routing, middleware, and API design",
      difficulty: "Intermediate",
      isNew: false
    },
    {
      id: 6,
      name: "HTML & CSS3",
      description: "Semantic HTML5 elements, CSS Grid, Flexbox, and responsive design techniques",
      difficulty: "Beginner",
      isNew: false
    },
    {
      id: 7,
      name: "HTML Canvas",
      description: "Canvas API for 2D graphics, animations, and interactive visualizations",
      difficulty: "Advanced",
      isNew: false
    },
    {
      id: 8,
      name: "PHP & Laravel",
      description: "PHP fundamentals and Laravel framework for modern web application development",
      difficulty: "Intermediate",
      isNew: false
    },
    {
      id: 9,
      name: "Java",
      description: "Java syntax, OOP principles, collections framework, and common design patterns",
      difficulty: "Intermediate",
      isNew: false
    },
    {
      id: 10,
      name: "C",
      description: "C programming fundamentals, memory management, and system-level programming",
      difficulty: "Advanced",
      isNew: false
    },
    {
      id: 11,
      name: "C++",
      description: "C++ features, STL containers, templates, and object-oriented programming concepts",
      difficulty: "Advanced",
      isNew: false
    },
    {
      id: 12,
      name: "C#",
      description: "C# language features, .NET framework, LINQ, and async programming patterns",
      difficulty: "Intermediate",
      isNew: false
    },
    {
      id: 13,
      name: "Go",
      description: "Go language syntax, concurrency patterns, and idiomatic Go programming practices",
      difficulty: "Intermediate",
      isNew: true
    },
    {
      id: 14,
      name: "Rust",
      description: "Rust ownership model, borrowing, lifetimes, and safe systems programming",
      difficulty: "Advanced",
      isNew: true
    },
    {
      id: 15,
      name: "Kotlin",
      description: "Kotlin syntax, null safety, coroutines, and Android development essentials",
      difficulty: "Intermediate",
      isNew: false
    },
    {
      id: 16,
      name: "Swift",
      description: "Swift language features, optionals, protocols, and iOS development fundamentals",
      difficulty: "Intermediate",
      isNew: false
    },
    {
      id: 17,
      name: "Bash",
      description: "Shell scripting, command-line utilities, and automation with Bash",
      difficulty: "Beginner",
      isNew: false
    },
    {
      id: 18,
      name: "PowerShell",
      description: "PowerShell cmdlets, scripting, and Windows system administration",
      difficulty: "Intermediate",
      isNew: false
    },
    {
      id: 19,
      name: "Markdown",
      description: "Markdown syntax for documentation, README files, and content formatting",
      difficulty: "Beginner",
      isNew: false
    },
    {
      id: 20,
      name: "JSON",
      description: "JSON structure, parsing, and data interchange format best practices",
      difficulty: "Beginner",
      isNew: false
    },
    {
      id: 21,
      name: "LaTeX",
      description: "LaTeX document preparation, mathematical typesetting, and academic writing",
      difficulty: "Intermediate",
      isNew: false
    },
    {
      id: 22,
      name: "MATLAB",
      description: "MATLAB syntax, matrix operations, and scientific computing techniques",
      difficulty: "Intermediate",
      isNew: false
    },
    {
      id: 23,
      name: "Sass",
      description: "Sass preprocessor features, mixins, functions, and CSS architecture",
      difficulty: "Beginner",
      isNew: false
    },
    {
      id: 24,
      name: "jQuery",
      description: "jQuery selectors, DOM manipulation, AJAX, and common plugin patterns",
      difficulty: "Beginner",
      isNew: false
    },
    {
      id: 25,
      name: "Ruby",
      description: "Ruby syntax, blocks, iterators, and object-oriented programming in Ruby",
      difficulty: "Intermediate",
      isNew: false
    },
    {
      id: 26,
      name: "Unity Shader Graph",
      description: "Visual shader creation, node-based workflows, and Unity graphics programming",
      difficulty: "Advanced",
      isNew: false
    },
    {
      id: 27,
      name: "Flask",
      description: "Flask web framework, routing, templates, and RESTful API development",
      difficulty: "Beginner",
      isNew: false
    },
    {
      id: 28,
      name: "Django",
      description: "Django framework, ORM, admin interface, and full-stack web development",
      difficulty: "Intermediate",
      isNew: false
    },
    {
      id: 29,
      name: "FastAPI",
      description: "FastAPI framework, async endpoints, automatic documentation, and type hints",
      difficulty: "Intermediate",
      isNew: true
    },
    {
      id: 30,
      name: "Selenium",
      description: "Web automation, browser testing, and element interaction with Selenium",
      difficulty: "Intermediate",
      isNew: false
    },
    {
      id: 31,
      name: "Git",
      description: "Version control commands, branching strategies, and collaborative workflows",
      difficulty: "Beginner",
      isNew: false
    },
    {
      id: 32,
      name: "Docker",
      description: "Container management, Dockerfile syntax, and Docker Compose orchestration",
      difficulty: "Intermediate",
      isNew: false
    },
    {
      id: 33,
      name: "Kubernetes",
      description: "Container orchestration, pods, services, and Kubernetes cluster management",
      difficulty: "Advanced",
      isNew: false
    },
    {
      id: 34,
      name: "Terraform",
      description: "Infrastructure as code, resource provisioning, and cloud automation",
      difficulty: "Advanced",
      isNew: true
    },
    {
      id: 35,
      name: "MySQL",
      description: "SQL queries, database design, indexing, and MySQL-specific features",
      difficulty: "Intermediate",
      isNew: false
    },
    {
      id: 36,
      name: "PostgreSQL",
      description: "Advanced SQL, JSONB operations, and PostgreSQL administration",
      difficulty: "Intermediate",
      isNew: false
    },
    {
      id: 37,
      name: "MongoDB",
      description: "NoSQL document database, aggregation pipeline, and MongoDB queries",
      difficulty: "Intermediate",
      isNew: false
    },
    {
      id: 38,
      name: "Redis",
      description: "In-memory data structures, caching strategies, and Redis commands",
      difficulty: "Intermediate",
      isNew: false
    },
    {
      id: 39,
      name: "Neo4j",
      description: "Graph database queries, Cypher language, and relationship modeling",
      difficulty: "Advanced",
      isNew: false
    }
  ];

  const topCheatSheets = [
    {
      id: 1,
      title: "JavaScript ES6+ Essential Features",
      category: "JavaScript",
      description: "Arrow functions, destructuring, spread operators, promises, async/await, and modern JavaScript patterns",
      views: 45230,
      rating: 4.8,
      isUpdated: true
    },
    {
      id: 2,
      title: "React Hooks Complete Guide",
      category: "React",
      description: "useState, useEffect, useContext, useReducer, custom hooks, and performance optimization techniques",
      views: 38950,
      rating: 4.9,
      isUpdated: false
    },
    {
      id: 3,
      title: "Python Data Structures & Algorithms",
      category: "Python",
      description: "Lists, dictionaries, sets, tuples, comprehensions, and common algorithm implementations",
      views: 32100,
      rating: 4.7,
      isUpdated: true
    },
    {
      id: 4,
      title: "Git Commands & Workflows",
      category: "Git",
      description: "Essential Git commands, branching strategies, merge conflicts, and collaborative development workflows",
      views: 28750,
      rating: 4.6,
      isUpdated: false
    },
    {
      id: 5,
      title: "Docker Container Management",
      category: "Docker",
      description: "Dockerfile best practices, container orchestration, volume management, and networking",
      views: 25400,
      rating: 4.8,
      isUpdated: true
    },
    {
      id: 6,
      title: "CSS Grid & Flexbox Layouts",
      category: "CSS",
      description: "Modern CSS layout techniques, responsive design patterns, and grid/flexbox combinations",
      views: 22890,
      rating: 4.7,
      isUpdated: false
    },
    {
      id: 7,
      title: "Node.js API Development",
      category: "Node.js",
      description: "Express routing, middleware, authentication, error handling, and RESTful API design",
      views: 20150,
      rating: 4.5,
      isUpdated: false
    },
    {
      id: 8,
      title: "TypeScript Type System",
      category: "TypeScript",
      description: "Type annotations, interfaces, generics, utility types, and advanced TypeScript patterns",
      views: 18670,
      rating: 4.9,
      isUpdated: true
    }
  ];

  useEffect(() => {
    let filtered = categories;

    if (searchQuery) {
      filtered = filtered?.filter(cat =>
        cat?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
        cat?.description?.toLowerCase()?.includes(searchQuery?.toLowerCase())
      );
    }

    if (selectedCategory !== 'all') {
      filtered = filtered?.filter(cat =>
        cat?.difficulty?.toLowerCase() === selectedCategory?.toLowerCase()
      );
    }

    setFilteredCategories(filtered);
  }, [searchQuery, selectedCategory]);

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  const handleCategoryFilter = (categoryId) => {
    setSelectedCategory(categoryId);
  };

  return (
    <div className="min-h-screen bg-background">
      <NavigationHeader onSearch={handleSearch} onCategoryFilter={handleCategoryFilter} />
      <main className="container mx-auto px-4 md:px-6 lg:px-8 py-6 md:py-8 lg:py-12">
        <section className="mb-8 md:mb-10 lg:mb-12">
          <div className="text-center mb-6 md:mb-8">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-3 md:mb-4">
              Developer Cheat Sheets Hub
            </h1>
            <p className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto">
              Quick reference guides for programming languages, frameworks, and developer tools. Find syntax, commands, and best practices in seconds.
            </p>
          </div>

          <StatsSection />
        </section>

        <section className="mb-8 md:mb-10 lg:mb-12">
          <div className="flex items-center gap-3 mb-4 md:mb-6">
            <div className="flex items-center justify-center w-8 h-8 md:w-10 md:h-10 bg-primary/10 rounded-md">
              <Icon name="TrendingUp" size={20} className="text-primary" />
            </div>
            <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-foreground">
              Top Cheat Sheets
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 lg:gap-6">
            {topCheatSheets?.map((sheet) => (
              <TopCheatSheetCard key={sheet?.id} sheet={sheet} />
            ))}
          </div>
        </section>

        <section>
          <div className="flex items-center gap-3 mb-4 md:mb-6">
            <div className="flex items-center justify-center w-8 h-8 md:w-10 md:h-10 bg-primary/10 rounded-md">
              <Icon name="LayoutGrid" size={20} className="text-primary" />
            </div>
            <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-foreground">
              Browse by Category
            </h2>
          </div>

          {filteredCategories?.length === 0 ? (
            <div className="text-center py-12 md:py-16">
              <div className="flex items-center justify-center w-16 h-16 md:w-20 md:h-20 bg-muted rounded-full mx-auto mb-4">
                <Icon name="Search" size={32} className="text-muted-foreground" />
              </div>
              <h3 className="text-lg md:text-xl font-semibold text-foreground mb-2">
                No results found
              </h3>
              <p className="text-sm md:text-base text-muted-foreground">
                Try adjusting your search or filter criteria
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 lg:gap-6">
              {filteredCategories?.map((category) => (
                <CategoryCard key={category?.id} category={category} />
              ))}
            </div>
          )}
        </section>

        <section className="mt-12 md:mt-16 lg:mt-20 text-center">
          <div className="bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20 rounded-lg p-6 md:p-8 lg:p-10">
            <Icon name="Sparkles" size={48} className="text-primary mx-auto mb-4" />
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
              Can't find what you're looking for?
            </h2>
            <p className="text-base md:text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
              We're constantly adding new cheat sheets. Use the search feature or check back regularly for updates.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Icon name="Calendar" size={16} />
                <span>Last updated: January 7, {new Date()?.getFullYear()}</span>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="border-t border-input bg-card mt-12 md:mt-16 lg:mt-20">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 py-6 md:py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Icon name="Code2" size={20} className="text-primary" />
              <span className="text-sm text-muted-foreground">
                © {new Date()?.getFullYear()} CheatSheets Hub. All rights reserved.
              </span>
            </div>
            <div className="flex items-center gap-4">
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                About
              </a>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Contribute
              </a>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                GitHub
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomeDashboard;