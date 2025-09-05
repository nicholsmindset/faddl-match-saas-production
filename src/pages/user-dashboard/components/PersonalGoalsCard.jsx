import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PersonalGoalsCard = ({ goals, onUpdateGoal, onCreateGoal }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const goalTypes = {
    marriage_timeline: {
      icon: 'Calendar',
      color: 'text-primary',
      bgColor: 'bg-primary/10'
    },
    profile_improvement: {
      icon: 'User',
      color: 'text-accent',
      bgColor: 'bg-accent/10'
    },
    communication: {
      icon: 'MessageCircle',
      color: 'text-success',
      bgColor: 'bg-success/10'
    },
    spiritual_growth: {
      icon: 'BookOpen',
      color: 'text-warning',
      bgColor: 'bg-warning/10'
    }
  };

  const getProgressPercentage = (current, target) => {
    return Math.min((current / target) * 100, 100);
  };

  const getProgressColor = (percentage) => {
    if (percentage >= 100) return 'bg-success';
    if (percentage >= 75) return 'bg-primary';
    if (percentage >= 50) return 'bg-warning';
    return 'bg-error';
  };

  const formatDeadline = (deadline) => {
    const date = new Date(deadline);
    const now = new Date();
    const diffTime = date - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return 'Overdue';
    if (diffDays === 0) return 'Due today';
    if (diffDays === 1) return 'Due tomorrow';
    if (diffDays <= 7) return `${diffDays} days left`;
    if (diffDays <= 30) return `${Math.ceil(diffDays / 7)} weeks left`;
    return `${Math.ceil(diffDays / 30)} months left`;
  };

  const handleCreateGoal = () => {
    onCreateGoal?.();
  };

  const handleUpdateGoal = (goalId, progress) => {
    onUpdateGoal?.(goalId, progress);
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-islamic p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Personal Goals</h3>
        <div className="flex space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleCreateGoal}
            iconName="Plus"
            iconPosition="left"
            iconSize={16}
          >
            Add Goal
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
            iconName={isExpanded ? "ChevronUp" : "ChevronDown"}
            iconPosition="right"
            iconSize={16}
          >
            {isExpanded ? 'Less' : 'All'}
          </Button>
        </div>
      </div>
      {goals?.length === 0 ? (
        <div className="text-center py-8">
          <Icon name="Target" size={48} className="text-muted-foreground mx-auto mb-4" />
          <h4 className="text-lg font-medium text-foreground mb-2">No Goals Set</h4>
          <p className="text-sm text-muted-foreground mb-4">
            Set personal goals to track your matrimonial journey progress
          </p>
          <Button
            variant="default"
            onClick={handleCreateGoal}
            iconName="Plus"
            iconPosition="left"
            iconSize={16}
          >
            Create Your First Goal
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          {goals?.slice(0, isExpanded ? goals?.length : 3)?.map((goal) => {
            const typeInfo = goalTypes?.[goal?.type] || goalTypes?.profile_improvement;
            const progressPercentage = getProgressPercentage(goal?.currentProgress, goal?.targetValue);
            
            return (
              <div key={goal?.id} className="p-4 bg-muted/30 border border-border rounded-lg">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-start space-x-3">
                    <div className={`p-2 rounded-md ${typeInfo?.bgColor}`}>
                      <Icon name={typeInfo?.icon} size={16} className={typeInfo?.color} />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-semibold text-foreground">{goal?.title}</h4>
                      <p className="text-xs text-muted-foreground mt-1">{goal?.description}</p>
                    </div>
                  </div>
                  
                  {goal?.status === 'completed' && (
                    <div className="flex items-center space-x-1 px-2 py-1 bg-success/10 border border-success/20 rounded-md">
                      <Icon name="CheckCircle" size={12} className="text-success" />
                      <span className="text-xs font-medium text-success">Completed</span>
                    </div>
                  )}
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">Progress</span>
                    <span className="text-xs font-medium text-foreground">
                      {goal?.currentProgress}/{goal?.targetValue} {goal?.unit}
                    </span>
                  </div>
                  
                  <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                    <div 
                      className={`h-full transition-all duration-300 ${getProgressColor(progressPercentage)}`}
                      style={{ width: `${progressPercentage}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">
                      {formatDeadline(goal?.deadline)}
                    </span>
                    <span className="text-xs font-medium text-foreground">
                      {Math.round(progressPercentage)}% complete
                    </span>
                  </div>
                </div>
                {goal?.status !== 'completed' && (
                  <div className="mt-3 flex space-x-2">
                    <Button
                      variant="ghost"
                      size="xs"
                      onClick={() => handleUpdateGoal(goal?.id, goal?.currentProgress + 1)}
                      iconName="Plus"
                      iconPosition="left"
                      iconSize={12}
                    >
                      Update Progress
                    </Button>
                  </div>
                )}
              </div>
            );
          })}

          {!isExpanded && goals?.length > 3 && (
            <div className="text-center pt-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsExpanded(true)}
                iconName="ChevronDown"
                iconPosition="right"
                iconSize={16}
              >
                View {goals?.length - 3} More Goals
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default PersonalGoalsCard;