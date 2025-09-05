import React from 'react';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';
import Icon from '../../../components/AppIcon';

const ExpectationsStep = ({ formData, updateFormData, errors }) => {
  const marriageGoalOptions = [
    { value: 'companionship', label: 'Companionship and emotional support' },
    { value: 'family_building', label: 'Building a family with children' },
    { value: 'spiritual_growth', label: 'Spiritual growth and Islamic development' },
    { value: 'stability', label: 'Stability and security in life' },
    { value: 'partnership', label: 'Life partnership and shared goals' }
  ];

  const timelineOptions = [
    { value: 'within_6_months', label: 'Within 6 months' },
    { value: '6_12_months', label: '6-12 months' },
    { value: '1_2_years', label: '1-2 years' },
    { value: 'no_rush', label: 'No specific timeline' },
    { value: 'when_right_person', label: 'When I find the right person' }
  ];

  const livingArrangementOptions = [
    { value: 'own_place', label: 'Live in our own place' },
    { value: 'with_my_family', label: 'Live with my family' },
    { value: 'with_spouse_family', label: 'Live with spouse\'s family' },
    { value: 'flexible', label: 'Flexible based on circumstances' },
    { value: 'discuss_later', label: 'Discuss after engagement' }
  ];

  const childrenExpectationOptions = [
    { value: 'want_children', label: 'Want to have children together' },
    { value: 'open_to_children', label: 'Open to having children' },
    { value: 'no_more_children', label: 'Do not want more children' },
    { value: 'accept_stepchildren', label: 'Accept partner\'s children as my own' },
    { value: 'discuss_later', label: 'Discuss after marriage' }
  ];

  const communicationStyleOptions = [
    { value: 'daily_contact', label: 'Daily communication and contact' },
    { value: 'regular_checkins', label: 'Regular check-ins and updates' },
    { value: 'quality_time', label: 'Quality time over quantity' },
    { value: 'respectful_space', label: 'Respectful personal space' },
    { value: 'open_discussion', label: 'Open and honest discussions' }
  ];

  const handleInputChange = (field, value) => {
    updateFormData({ [field]: value });
  };

  const handleMarriageGoalChange = (goal, checked) => {
    const currentGoals = formData?.marriageGoals || [];
    if (checked) {
      updateFormData({ marriageGoals: [...currentGoals, goal] });
    } else {
      updateFormData({ marriageGoals: currentGoals?.filter(g => g !== goal) });
    }
  };

  const handleDealBreakerChange = (dealBreaker, checked) => {
    const currentDealBreakers = formData?.dealBreakers || [];
    if (checked) {
      updateFormData({ dealBreakers: [...currentDealBreakers, dealBreaker] });
    } else {
      updateFormData({ dealBreakers: currentDealBreakers?.filter(db => db !== dealBreaker) });
    }
  };

  const dealBreakerOptions = [
    { value: 'smoking', label: 'Smoking or tobacco use' },
    { value: 'alcohol', label: 'Alcohol consumption' },
    { value: 'non_practicing', label: 'Not practicing Islam' },
    { value: 'different_sect', label: 'Different Islamic sect' },
    { value: 'no_hijab', label: 'Not wearing hijab (for sisters)' },
    { value: 'previous_marriage', label: 'Previous marriage history' },
    { value: 'children', label: 'Having children from previous marriage' },
    { value: 'age_gap', label: 'Significant age difference' },
    { value: 'education_gap', label: 'Different education levels' },
    { value: 'career_focused', label: 'Very career-focused lifestyle' }
  ];

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-semibold text-foreground mb-2">
          Marriage Expectations
        </h2>
        <p className="text-muted-foreground">
          Share your goals and expectations for marriage to find compatible matches.
        </p>
      </div>
      <div className="space-y-6">
        <div>
          <label className="text-sm font-medium text-foreground mb-3 block">
            Marriage Goals <span className="text-error">*</span>
          </label>
          <p className="text-xs text-muted-foreground mb-4">
            What are your primary goals for marriage? Select all that apply.
          </p>
          <div className="grid grid-cols-1 gap-3">
            {marriageGoalOptions?.map((goal) => (
              <Checkbox
                key={goal?.value}
                label={goal?.label}
                checked={(formData?.marriageGoals || [])?.includes(goal?.value)}
                onChange={(e) => handleMarriageGoalChange(goal?.value, e?.target?.checked)}
              />
            ))}
          </div>
          {errors?.marriageGoals && (
            <p className="text-sm text-error mt-2">{errors?.marriageGoals}</p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Select
            label="Marriage Timeline"
            options={timelineOptions}
            value={formData?.marriageTimeline || ''}
            onChange={(value) => handleInputChange('marriageTimeline', value)}
            error={errors?.marriageTimeline}
            required
            placeholder="Select timeline"
            description="When would you like to get married?"
          />

          <Select
            label="Living Arrangement Preference"
            options={livingArrangementOptions}
            value={formData?.livingArrangement || ''}
            onChange={(value) => handleInputChange('livingArrangement', value)}
            error={errors?.livingArrangement}
            required
            placeholder="Select preference"
          />

          <Select
            label="Children Expectations"
            options={childrenExpectationOptions}
            value={formData?.childrenExpectation || ''}
            onChange={(value) => handleInputChange('childrenExpectation', value)}
            error={errors?.childrenExpectation}
            required
            placeholder="Select expectation"
          />

          <Select
            label="Communication Style"
            options={communicationStyleOptions}
            value={formData?.communicationStyle || ''}
            onChange={(value) => handleInputChange('communicationStyle', value)}
            error={errors?.communicationStyle}
            required
            placeholder="Select style"
          />
        </div>

        <Input
          label="What are you looking for in a spouse?"
          type="text"
          placeholder="Describe the qualities and characteristics you value most"
          value={formData?.spouseQualities || ''}
          onChange={(e) => handleInputChange('spouseQualities', e?.target?.value)}
          error={errors?.spouseQualities}
          description="Share what matters most to you in a life partner"
        />

        <Input
          label="Family Values & Traditions"
          type="text"
          placeholder="Describe your family values and important traditions"
          value={formData?.familyValues || ''}
          onChange={(e) => handleInputChange('familyValues', e?.target?.value)}
          error={errors?.familyValues}
          description="What family values and traditions are important to you?"
        />

        <div>
          <label className="text-sm font-medium text-foreground mb-3 block">
            Deal Breakers
          </label>
          <p className="text-xs text-muted-foreground mb-4">
            Select any factors that would be incompatible with your values (optional)
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {dealBreakerOptions?.map((dealBreaker) => (
              <Checkbox
                key={dealBreaker?.value}
                label={dealBreaker?.label}
                checked={(formData?.dealBreakers || [])?.includes(dealBreaker?.value)}
                onChange={(e) => handleDealBreakerChange(dealBreaker?.value, e?.target?.checked)}
              />
            ))}
          </div>
        </div>
      </div>
      <div className="bg-accent/5 p-4 rounded-lg border border-accent/20">
        <div className="flex items-start space-x-3">
          <Icon name="Lightbulb" size={20} className="text-accent flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="text-sm font-medium text-foreground mb-1">Honest Communication</h4>
            <p className="text-xs text-muted-foreground">
              Being clear about your expectations helps create successful matches. Remember that 
              marriage in Islam is about finding a partner who complements your deen (faith) and 
              supports your journey toward Allah. Be honest about your needs while remaining 
              open to Allah's plan for you.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExpectationsStep;