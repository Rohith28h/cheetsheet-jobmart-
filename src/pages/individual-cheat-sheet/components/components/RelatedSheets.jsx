import Icon from '../../../../components/AppIcon';

const StatsSection = () => {
  const stats = [
    {
      id: 1,
      label: "Total Cheat Sheets",
      value: "150+",
      icon: "FileText",
      color: "text-primary",
      bgColor: "bg-primary/10"
    },
    {
      id: 2,
      label: "Programming Languages",
      value: "25+",
      icon: "Code2",
      color: "text-accent",
      bgColor: "bg-accent/10"
    },
    {
      id: 3,
      label: "Active Developers",
      value: "50K+",
      icon: "Users",
      color: "text-success",
      bgColor: "bg-success/10"
    },
    {
      id: 4,
      label: "Monthly Updates",
      value: "Weekly",
      icon: "RefreshCw",
      color: "text-warning",
      bgColor: "bg-warning/10"
    }
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
      {stats?.map((stat) => (
        <div
          key={stat?.id}
          className="
            bg-card border border-input
            rounded-lg
            p-4 md:p-5
            transition-all duration-250
            hover:shadow-md hover:border-primary/30
          "
        >
          <div className="flex items-center gap-3 mb-2">
            <div className={`
              flex items-center justify-center
              w-10 h-10
              ${stat?.bgColor}
              rounded-md
            `}>
              <Icon name={stat?.icon} size={20} className={stat?.color} />
            </div>
          </div>
          <div className="text-2xl md:text-3xl font-bold text-foreground mb-1">
            {stat?.value}
          </div>
          <div className="text-xs md:text-sm text-muted-foreground">
            {stat?.label}
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsSection;