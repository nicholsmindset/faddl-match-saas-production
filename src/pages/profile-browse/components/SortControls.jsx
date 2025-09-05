import React from 'react';
import Icon from '../../../components/AppIcon';
import Select from '../../../components/ui/Select';

const SortControls = ({ 
  sortBy, 
  onSortChange, 
  viewMode, 
  onViewModeChange,
  className = ""
}) => {
  const sortOptions = [
    { value: 'relevance', label: 'Most Relevant' },
    { value: 'recent', label: 'Recently Active' },
    { value: 'compatibility', label: 'Best Compatibility' },
    { value: 'newest', label: 'Newest Members' },
    { value: 'age_asc', label: 'Age: Youngest First' },
    { value: 'age_desc', label: 'Age: Oldest First' }
  ];

  const viewModes = [
    { value: 'grid', icon: 'Grid3X3', label: 'Grid View' },
    { value: 'list', icon: 'List', label: 'List View' }
  ];

  return (
    <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${className}`}>
      {/* Sort Controls */}
      <div className="flex items-center space-x-3">
        <Icon name="ArrowUpDown" size={16} className="text-muted-foreground" />
        <Select
          placeholder="Sort by"
          options={sortOptions}
          value={sortBy}
          onChange={onSortChange}
          className="min-w-[200px]"
        />
      </div>
      {/* View Mode Toggle */}
      <div className="flex items-center space-x-2">
        <span className="text-sm text-muted-foreground hidden sm:block">View:</span>
        <div className="flex bg-muted rounded-lg p-1">
          {viewModes?.map((mode) => (
            <button
              key={mode?.value}
              onClick={() => onViewModeChange(mode?.value)}
              className={`
                flex items-center space-x-1 px-3 py-1.5 rounded-md text-sm font-medium transition-smooth
                ${viewMode === mode?.value
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground hover:bg-background'
                }
              `}
              title={mode?.label}
            >
              <Icon name={mode?.icon} size={16} />
              <span className="hidden sm:inline">{mode?.label?.split(' ')?.[0]}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SortControls;