import React from 'react';
import Icon from '../../../components/AppIcon';

const FamilyInfoSection = ({ profile }) => {
  const {
    familyType = "Not specified",
    siblings = 0,
    parentStatus = "Not specified",
    familyValues = "Not specified",
    guardianInvolvement = "Not specified",
    culturalBackground = "Not specified",
    familyLocation = "Not specified",
    dependents = 0
  } = profile?.familyInfo || {};

  const familyItems = [
    { icon: 'Home', label: 'Family Type', value: familyType },
    { icon: 'Users', label: 'Siblings', value: siblings === 0 ? 'No siblings' : `${siblings} ${siblings === 1 ? 'sibling' : 'siblings'}` },
    { icon: 'Heart', label: 'Parent Status', value: parentStatus },
    { icon: 'Shield', label: 'Guardian Involvement', value: guardianInvolvement },
    { icon: 'Globe', label: 'Cultural Background', value: culturalBackground },
    { icon: 'MapPin', label: 'Family Location', value: familyLocation },
    { icon: 'Baby', label: 'Dependents', value: dependents === 0 ? 'No dependents' : `${dependents} ${dependents === 1 ? 'dependent' : 'dependents'}` }
  ];

  const getGuardianStatus = () => {
    if (guardianInvolvement === "Highly involved") {
      return { color: 'text-success', bg: 'bg-success/10', border: 'border-success/20' };
    } else if (guardianInvolvement === "Moderately involved") {
      return { color: 'text-warning', bg: 'bg-warning/10', border: 'border-warning/20' };
    } else if (guardianInvolvement === "Minimally involved") {
      return { color: 'text-muted-foreground', bg: 'bg-muted', border: 'border-border' };
    }
    return { color: 'text-muted-foreground', bg: 'bg-muted', border: 'border-border' };
  };

  const guardianStatus = getGuardianStatus();

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center space-x-2 mb-4">
        <Icon name="Users" size={20} className="text-primary" />
        <h3 className="text-lg font-semibold text-foreground">Family Background</h3>
      </div>
      <div className="space-y-4">
        {/* Guardian Involvement Highlight */}
        <div className={`p-4 ${guardianStatus?.bg} border ${guardianStatus?.border} rounded-lg`}>
          <div className="flex items-center space-x-2">
            <Icon name="Shield" size={16} className="text-primary" />
            <span className="text-sm font-medium text-foreground">Guardian Involvement</span>
          </div>
          <p className={`text-lg font-semibold mt-1 ${guardianStatus?.color}`}>
            {guardianInvolvement}
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            Family participation in matrimonial process
          </p>
        </div>

        {/* Family Information Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {familyItems?.filter(item => item?.label !== 'Guardian Involvement')?.map((item, index) => (
            <div key={index} className="flex items-start space-x-3">
              <div className="p-2 bg-muted rounded-md flex-shrink-0">
                <Icon name={item?.icon} size={16} className="text-muted-foreground" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground">{item?.label}</p>
                <p className="text-sm text-muted-foreground break-words">{item?.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Family Values */}
        {familyValues !== "Not specified" && (
          <div className="pt-4 border-t border-border">
            <h4 className="text-sm font-medium text-foreground mb-2">Family Values</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">{familyValues}</p>
          </div>
        )}

        {/* Sensitivity Note for Divorced/Widowed */}
        <div className="pt-4 border-t border-border">
          <div className="flex items-start space-x-2 p-3 bg-muted/50 rounded-lg">
            <Icon name="Heart" size={16} className="text-primary mt-0.5" />
            <div>
              <p className="text-sm font-medium text-foreground">Respectful Approach</p>
              <p className="text-xs text-muted-foreground">
                We honor all family backgrounds and life experiences with dignity and respect.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FamilyInfoSection;