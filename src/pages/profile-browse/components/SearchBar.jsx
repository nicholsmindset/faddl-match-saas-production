import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';

const SearchBar = ({ 
  searchQuery, 
  onSearchChange, 
  onSearchSubmit,
  placeholder = "Search by name, location, or profession...",
  className = ""
}) => {
  const [localQuery, setLocalQuery] = useState(searchQuery || '');
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    setLocalQuery(searchQuery || '');
  }, [searchQuery]);

  const handleInputChange = (e) => {
    const value = e?.target?.value;
    setLocalQuery(value);
    
    // Debounced search
    const timeoutId = setTimeout(() => {
      onSearchChange?.(value);
    }, 300);

    return () => clearTimeout(timeoutId);
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    setIsSearching(true);
    onSearchSubmit?.(localQuery);
    
    // Simulate search delay
    setTimeout(() => {
      setIsSearching(false);
    }, 1000);
  };

  const handleClear = () => {
    setLocalQuery('');
    onSearchChange?.('');
  };

  return (
    <form onSubmit={handleSubmit} className={`relative ${className}`}>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Icon name="Search" size={16} className="text-muted-foreground" />
        </div>
        
        <Input
          type="search"
          placeholder={placeholder}
          value={localQuery}
          onChange={handleInputChange}
          className="pl-10 pr-20"
        />
        
        <div className="absolute inset-y-0 right-0 flex items-center space-x-1 pr-2">
          {localQuery && (
            <button
              type="button"
              onClick={handleClear}
              className="p-1 text-muted-foreground hover:text-foreground transition-smooth rounded"
            >
              <Icon name="X" size={14} />
            </button>
          )}
          
          <Button
            type="submit"
            variant="ghost"
            size="sm"
            loading={isSearching}
            iconName="Search"
            iconSize={14}
            className="px-2"
          >
            <span className="sr-only">Search</span>
          </Button>
        </div>
      </div>
    </form>
  );
};

export default SearchBar;