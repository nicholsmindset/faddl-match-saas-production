import React from 'react';
import Icon from '../../../components/AppIcon';

const GuardianOverviewSection = ({ profile, currentUser }) => {
  const {
    guardianInvolvement = "Not specified",
    guardianName = "",
    guardianRelation = "",
    approvalRequired = false,
    familyOversight = false
  } = profile?.guardianInfo || {};

  // Don't show section if no guardian involvement
  if (guardianInvolvement === "Not specified" || guardianInvolvement === "Minimally involved") {
    return null;
  }

  const getInvolvementLevel = () => {
    switch (guardianInvolvement) {
      case "Highly involved":
        return {
          color: 'text-success',
          bg: 'bg-success/10',
          border: 'border-success/20',
          icon: 'ShieldCheck',
          description: 'Guardian actively participates in matrimonial decisions'
        };
      case "Moderately involved":
        return {
          color: 'text-warning',
          bg: 'bg-warning/10',
          border: 'border-warning/20',
          icon: 'Shield',
          description: 'Guardian provides guidance and oversight'
        };
      default:
        return {
          color: 'text-muted-foreground',
          bg: 'bg-muted',
          border: 'border-border',
          icon: 'User',
          description: 'Limited guardian involvement'
        };
    }
  };

  const involvementInfo = getInvolvementLevel();

  const guardianFeatures = [
    {
      icon: 'Eye',
      label: 'Profile Oversight',
      active: familyOversight,
      description: 'Guardian can review profile interactions'
    },
    {
      icon: 'MessageCircle',
      label: 'Chat Monitoring',
      active: approvalRequired,
      description: 'Guardian oversight of conversations'
    },
    {
      icon: 'CheckCircle',
      label: 'Approval Required',
      active: approvalRequired,
      description: 'Guardian approval needed for major decisions'
    },
    {
      icon: 'Users',
      label: 'Family Involvement',
      active: true,
      description: 'Family participates in matrimonial process'
    }
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center space-x-2 mb-4">
        <Icon name="Shield" size={20} className="text-primary" />
        <h3 className="text-lg font-semibold text-foreground">Guardian Involvement</h3>
      </div>
      <div className="space-y-4">
        {/* Guardian Level Indicator */}
        <div className={`p-4 ${involvementInfo?.bg} border ${involvementInfo?.border} rounded-lg`}>
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-card rounded-md">
              <Icon name={involvementInfo?.icon} size={20} className={involvementInfo?.color} />
            </div>
            <div className="flex-1">
              <p className={`font-semibold ${involvementInfo?.color}`}>
                {guardianInvolvement}
              </p>
              <p className="text-sm text-muted-foreground">
                {involvementInfo?.description}
              </p>
            </div>
          </div>
        </div>

        {/* Guardian Information */}
        {guardianName && (
          <div className="p-4 bg-muted/30 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="User" size={16} className="text-muted-foreground" />
              <span className="text-sm font-medium text-foreground">Guardian Details</span>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-foreground">{guardianName}</p>
              {guardianRelation && (
                <p className="text-xs text-muted-foreground">{guardianRelation}</p>
              )}
            </div>
          </div>
        )}

        {/* Guardian Features */}
        <div>
          <h4 className="text-sm font-medium text-foreground mb-3">Oversight Features</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {guardianFeatures?.map((feature, index) => (
              <div
                key={index}
                className={`p-3 rounded-lg border transition-smooth ${
                  feature?.active
                    ? 'bg-success/5 border-success/20' :'bg-muted/30 border-border'
                }`}
              >
                <div className="flex items-center space-x-2 mb-1">
                  <Icon
                    name={feature?.icon}
                    size={14}
                    className={feature?.active ? 'text-success' : 'text-muted-foreground'}
                  />
                  <span className="text-sm font-medium text-foreground">
                    {feature?.label}
                  </span>
                  {feature?.active && (
                    <Icon name="Check" size={12} className="text-success" />
                  )}
                </div>
                <p className="text-xs text-muted-foreground">
                  {feature?.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Islamic Context */}
        <div className="pt-4 border-t border-border">
          <div className="flex items-start space-x-2 p-3 bg-primary/5 border border-primary/20 rounded-lg">
            <Icon name="BookOpen" size={16} className="text-primary mt-0.5" />
            <div>
              <p className="text-sm font-medium text-foreground">Islamic Guidance</p>
              <p className="text-xs text-muted-foreground">
                Guardian involvement follows Islamic principles of family guidance in matrimonial matters (Wali system).
              </p>
            </div>
          </div>
        </div>

        {/* Privacy Notice */}
        <div className="pt-2">
          <div className="flex items-start space-x-2 p-3 bg-muted/50 rounded-lg">
            <Icon name="Lock" size={16} className="text-muted-foreground mt-0.5" />
            <div>
              <p className="text-sm font-medium text-foreground">Privacy & Respect</p>
              <p className="text-xs text-muted-foreground">
                All guardian oversight respects privacy while ensuring family values are maintained.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GuardianOverviewSection;