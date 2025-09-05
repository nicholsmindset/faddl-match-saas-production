import React from 'react';
import Icon from '../../../components/AppIcon';

const BasicInfoSection = ({ profile }) => {
  const {
    name = "Anonymous User",
    age = 0,
    location = "Singapore",
    occupation = "Not specified",
    education = "Not specified",
    maritalStatus = "Not specified",
    children = 0,
    languages = [],
    height = "Not specified",
    ethnicity = "Not specified"
  } = profile;

  const infoItems = [
    { icon: 'MapPin', label: 'Location', value: location },
    { icon: 'Briefcase', label: 'Occupation', value: occupation },
    { icon: 'GraduationCap', label: 'Education', value: education },
    { icon: 'Heart', label: 'Marital Status', value: maritalStatus },
    { icon: 'Users', label: 'Children', value: children === 0 ? 'No children' : `${children} ${children === 1 ? 'child' : 'children'}` },
    { icon: 'Globe', label: 'Languages', value: languages?.length > 0 ? languages?.join(', ') : 'Not specified' },
    { icon: 'Ruler', label: 'Height', value: height },
    { icon: 'User', label: 'Ethnicity', value: ethnicity }
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center space-x-2 mb-4">
        <Icon name="User" size={20} className="text-primary" />
        <h3 className="text-lg font-semibold text-foreground">Basic Information</h3>
      </div>
      <div className="space-y-4">
        {/* Name and Age Header */}
        <div className="pb-4 border-b border-border">
          <h2 className="text-2xl font-bold text-foreground">{name}</h2>
          <p className="text-lg text-muted-foreground">{age} years old</p>
        </div>

        {/* Information Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {infoItems?.map((item, index) => (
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
      </div>
    </div>
  );
};

export default BasicInfoSection;