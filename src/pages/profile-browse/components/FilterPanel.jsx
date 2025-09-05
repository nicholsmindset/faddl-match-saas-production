import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const FilterPanel = ({ 
  filters, 
  onFiltersChange, 
  onClearFilters,
  isOpen,
  onToggle,
  className = ""
}) => {
  const [localFilters, setLocalFilters] = useState(filters);

  const ageRanges = [
    { value: '25-30', label: '25-30 years' },
    { value: '31-35', label: '31-35 years' },
    { value: '36-40', label: '36-40 years' },
    { value: '41-45', label: '41-45 years' },
    { value: '46-50', label: '46-50 years' },
    { value: '50+', label: '50+ years' }
  ];

  const locations = [
    { value: 'central', label: 'Central Singapore' },
    { value: 'north', label: 'North Singapore' },
    { value: 'south', label: 'South Singapore' },
    { value: 'east', label: 'East Singapore' },
    { value: 'west', label: 'West Singapore' },
    { value: 'northeast', label: 'Northeast Singapore' },
    { value: 'northwest', label: 'Northwest Singapore' }
  ];

  const educationLevels = [
    { value: 'secondary', label: 'Secondary Education' },
    { value: 'diploma', label: 'Diploma' },
    { value: 'bachelor', label: "Bachelor\'s Degree" },
    { value: 'master', label: "Master\'s Degree" },
    { value: 'phd', label: 'PhD/Doctorate' },
    { value: 'professional', label: 'Professional Certification' }
  ];

  const religiosityLevels = [
    { value: 'practicing', label: 'Practicing' },
    { value: 'moderate', label: 'Moderate' },
    { value: 'conservative', label: 'Conservative' },
    { value: 'liberal', label: 'Liberal' }
  ];

  const marriageGoals = [
    { value: 'companionship', label: 'Companionship' },
    { value: 'family', label: 'Building Family' },
    { value: 'spiritual', label: 'Spiritual Partnership' },
    { value: 'support', label: 'Mutual Support' }
  ];

  const handleFilterChange = (key, value) => {
    const updatedFilters = { ...localFilters, [key]: value };
    setLocalFilters(updatedFilters);
    onFiltersChange(updatedFilters);
  };

  const handleClearAll = () => {
    const clearedFilters = {
      ageRange: '',
      location: [],
      education: [],
      religiosity: [],
      hasChildren: null,
      acceptsChildren: null,
      marriageGoals: []
    };
    setLocalFilters(clearedFilters);
    onFiltersChange(clearedFilters);
    onClearFilters();
  };

  const getActiveFilterCount = () => {
    let count = 0;
    if (localFilters?.ageRange) count++;
    if (localFilters?.location?.length > 0) count++;
    if (localFilters?.education?.length > 0) count++;
    if (localFilters?.religiosity?.length > 0) count++;
    if (localFilters?.hasChildren !== null) count++;
    if (localFilters?.acceptsChildren !== null) count++;
    if (localFilters?.marriageGoals?.length > 0) count++;
    return count;
  };

  const activeCount = getActiveFilterCount();

  return (
    <>
      {/* Mobile Filter Toggle */}
      <div className="lg:hidden mb-4">
        <Button
          variant="outline"
          onClick={onToggle}
          iconName="Filter"
          iconPosition="left"
          iconSize={16}
          fullWidth
        >
          Filters {activeCount > 0 && `(${activeCount})`}
        </Button>
      </div>
      {/* Filter Panel */}
      <div className={`
        ${className}
        ${isOpen ? 'block' : 'hidden lg:block'}
        bg-card border border-border rounded-lg shadow-islamic p-4 space-y-4
      `}>
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground flex items-center space-x-2">
            <Icon name="Filter" size={20} className="text-primary" />
            <span>Filters</span>
            {activeCount > 0 && (
              <span className="bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full">
                {activeCount}
              </span>
            )}
          </h3>
          {activeCount > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClearAll}
              className="text-error hover:text-error-foreground hover:bg-error"
            >
              Clear All
            </Button>
          )}
        </div>

        {/* Age Range */}
        <div>
          <Select
            label="Age Range"
            placeholder="Select age range"
            options={ageRanges}
            value={localFilters?.ageRange}
            onChange={(value) => handleFilterChange('ageRange', value)}
            className="mb-3"
          />
        </div>

        {/* Location */}
        <div>
          <Select
            label="Location"
            placeholder="Select locations"
            options={locations}
            value={localFilters?.location}
            onChange={(value) => handleFilterChange('location', value)}
            multiple
            searchable
            className="mb-3"
          />
        </div>

        {/* Education Level */}
        <div>
          <Select
            label="Education Level"
            placeholder="Select education levels"
            options={educationLevels}
            value={localFilters?.education}
            onChange={(value) => handleFilterChange('education', value)}
            multiple
            className="mb-3"
          />
        </div>

        {/* Religiosity */}
        <div>
          <Select
            label="Religiosity Level"
            placeholder="Select religiosity levels"
            options={religiosityLevels}
            value={localFilters?.religiosity}
            onChange={(value) => handleFilterChange('religiosity', value)}
            multiple
            className="mb-3"
          />
        </div>

        {/* Children Preferences */}
        <div className="space-y-3">
          <h4 className="text-sm font-medium text-foreground">Children Preferences</h4>
          
          <div className="space-y-2">
            <Checkbox
              label="Has children"
              checked={localFilters?.hasChildren === true}
              onChange={(e) => handleFilterChange('hasChildren', e?.target?.checked ? true : null)}
            />
            <Checkbox
              label="No children"
              checked={localFilters?.hasChildren === false}
              onChange={(e) => handleFilterChange('hasChildren', e?.target?.checked ? false : null)}
            />
          </div>

          <div className="space-y-2">
            <Checkbox
              label="Accepts children"
              checked={localFilters?.acceptsChildren === true}
              onChange={(e) => handleFilterChange('acceptsChildren', e?.target?.checked ? true : null)}
            />
            <Checkbox
              label="Prefers no children"
              checked={localFilters?.acceptsChildren === false}
              onChange={(e) => handleFilterChange('acceptsChildren', e?.target?.checked ? false : null)}
            />
          </div>
        </div>

        {/* Marriage Goals */}
        <div>
          <Select
            label="Marriage Goals"
            placeholder="Select marriage goals"
            options={marriageGoals}
            value={localFilters?.marriageGoals}
            onChange={(value) => handleFilterChange('marriageGoals', value)}
            multiple
            className="mb-3"
          />
        </div>

        {/* Mobile Close Button */}
        <div className="lg:hidden pt-4 border-t border-border">
          <Button
            variant="primary"
            onClick={onToggle}
            fullWidth
          >
            Apply Filters
          </Button>
        </div>
      </div>
    </>
  );
};

export default FilterPanel;