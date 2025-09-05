import React from 'react';
import Icon from '../../../components/AppIcon';

const CompatibilityPanel = ({ profile, currentUser }) => {
  // Mock compatibility calculation
  const calculateCompatibility = () => {
    const factors = [
      { key: 'age', weight: 20, match: Math.random() > 0.3 },
      { key: 'location', weight: 25, match: Math.random() > 0.2 },
      { key: 'religiosity', weight: 30, match: Math.random() > 0.4 },
      { key: 'education', weight: 15, match: Math.random() > 0.3 },
      { key: 'lifestyle', weight: 10, match: Math.random() > 0.5 }
    ];

    const totalScore = factors?.reduce((sum, factor) => {
      return sum + (factor?.match ? factor?.weight : 0);
    }, 0);

    return {
      score: totalScore,
      factors: factors
    };
  };

  const compatibility = calculateCompatibility();

  const getCompatibilityColor = (score) => {
    if (score >= 80) return { color: 'text-success', bg: 'bg-success/10', border: 'border-success/20' };
    if (score >= 60) return { color: 'text-warning', bg: 'bg-warning/10', border: 'border-warning/20' };
    return { color: 'text-error', bg: 'bg-error/10', border: 'border-error/20' };
  };

  const compatibilityStyle = getCompatibilityColor(compatibility?.score);

  const sharedPreferences = [
    { icon: 'MapPin', label: 'Same City', value: 'Singapore' },
    { icon: 'BookOpen', label: 'Similar Religiosity', value: 'Moderately Religious' },
    { icon: 'GraduationCap', label: 'Education Level', value: 'University Graduate' },
    { icon: 'Users', label: 'Family Values', value: 'Traditional Islamic' }
  ];

  const connectionPotential = [
    { icon: 'Heart', label: 'Mutual Interests', count: 5 },
    { icon: 'Star', label: 'Shared Goals', count: 3 },
    { icon: 'Users', label: 'Common Friends', count: 2 },
    { icon: 'MapPin', label: 'Nearby Location', count: 1 }
  ];

  return (
    <div className="space-y-6">
      {/* Compatibility Score */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Icon name="Heart" size={20} className="text-primary" />
          <h3 className="text-lg font-semibold text-foreground">Compatibility</h3>
        </div>

        <div className={`p-4 ${compatibilityStyle?.bg} border ${compatibilityStyle?.border} rounded-lg mb-4`}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">Overall Match</p>
              <p className={`text-2xl font-bold ${compatibilityStyle?.color}`}>
                {compatibility?.score}%
              </p>
            </div>
            <div className="relative w-16 h-16">
              <svg className="w-16 h-16 transform -rotate-90" viewBox="0 0 36 36">
                <path
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="text-muted"
                />
                <path
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeDasharray={`${compatibility?.score}, 100`}
                  className={compatibilityStyle?.color}
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Compatibility Factors */}
        <div className="space-y-2">
          <h4 className="text-sm font-medium text-foreground">Match Factors</h4>
          {compatibility?.factors?.map((factor, index) => (
            <div key={index} className="flex items-center justify-between py-2">
              <span className="text-sm text-muted-foreground capitalize">{factor?.key}</span>
              <div className="flex items-center space-x-2">
                <span className="text-xs text-muted-foreground">{factor?.weight}%</span>
                <Icon 
                  name={factor?.match ? "Check" : "X"} 
                  size={14} 
                  className={factor?.match ? "text-success" : "text-error"} 
                />
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Shared Preferences */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Icon name="Users" size={20} className="text-primary" />
          <h3 className="text-lg font-semibold text-foreground">Shared Preferences</h3>
        </div>

        <div className="space-y-3">
          {sharedPreferences?.map((item, index) => (
            <div key={index} className="flex items-center space-x-3 p-3 bg-muted/30 rounded-lg">
              <div className="p-2 bg-primary/10 rounded-md">
                <Icon name={item?.icon} size={14} className="text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">{item?.label}</p>
                <p className="text-xs text-muted-foreground">{item?.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Connection Potential */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Icon name="Zap" size={20} className="text-primary" />
          <h3 className="text-lg font-semibold text-foreground">Connection Potential</h3>
        </div>

        <div className="space-y-3">
          {connectionPotential?.map((item, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Icon name={item?.icon} size={16} className="text-muted-foreground" />
                <span className="text-sm text-foreground">{item?.label}</span>
              </div>
              <span className="text-sm font-medium text-primary">{item?.count}</span>
            </div>
          ))}
        </div>

        <div className="mt-4 pt-4 border-t border-border">
          <div className="flex items-center space-x-2 p-3 bg-success/5 border border-success/20 rounded-lg">
            <Icon name="Lightbulb" size={16} className="text-success" />
            <div>
              <p className="text-sm font-medium text-foreground">High Compatibility</p>
              <p className="text-xs text-muted-foreground">
                Strong potential for meaningful connection based on shared values
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompatibilityPanel;