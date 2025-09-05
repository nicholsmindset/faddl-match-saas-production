import React from 'react';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';
import Icon from '../../../components/AppIcon';

const ReligiousPreferencesStep = ({ formData, updateFormData, errors }) => {
  const religiositylevelOptions = [
    { value: 'practicing', label: 'Practicing - Regular prayers and Islamic obligations' },
    { value: 'moderate', label: 'Moderate - Following basic Islamic principles' },
    { value: 'learning', label: 'Learning - Growing in Islamic knowledge' },
    { value: 'cultural', label: 'Cultural - Islamic identity and traditions' }
  ];

  const sectOptions = [
    { value: 'sunni', label: 'Sunni' },
    { value: 'shia', label: 'Shia' },
    { value: 'no_preference', label: 'No specific preference' }
  ];

  const madhhabOptions = [
    { value: 'hanafi', label: 'Hanafi' },
    { value: 'maliki', label: 'Maliki' },
    { value: 'shafii', label: 'Shafi\'i' },
    { value: 'hanbali', label: 'Hanbali' },
    { value: 'no_preference', label: 'No specific preference' }
  ];

  const prayerFrequencyOptions = [
    { value: 'five_daily', label: 'Five daily prayers regularly' },
    { value: 'most_prayers', label: 'Most prayers, working on consistency' },
    { value: 'some_prayers', label: 'Some prayers, learning to be regular' },
    { value: 'friday_eid', label: 'Friday prayers and Eid celebrations' }
  ];

  const hijabPreferenceOptions = [
    { value: 'always', label: 'Always wear hijab' },
    { value: 'mostly', label: 'Wear hijab in most situations' },
    { value: 'sometimes', label: 'Wear hijab sometimes' },
    { value: 'not_applicable', label: 'Not applicable' }
  ];

  const guardianInvolvementOptions = [
    { value: 'full_involvement', label: 'Full guardian involvement in process' },
    { value: 'consultation', label: 'Guardian consultation on important decisions' },
    { value: 'notification', label: 'Keep guardian informed of progress' },
    { value: 'minimal', label: 'Minimal guardian involvement' }
  ];

  const handleInputChange = (field, value) => {
    updateFormData({ [field]: value });
  };

  const handleHalalPracticeChange = (practice, checked) => {
    const currentPractices = formData?.halalPractices || [];
    if (checked) {
      updateFormData({ halalPractices: [...currentPractices, practice] });
    } else {
      updateFormData({ halalPractices: currentPractices?.filter(p => p !== practice) });
    }
  };

  const halalPractices = [
    { value: 'halal_food', label: 'Strictly halal food only' },
    { value: 'no_alcohol', label: 'No alcohol consumption' },
    { value: 'islamic_finance', label: 'Islamic banking and finance' },
    { value: 'modest_dress', label: 'Modest dressing principles' },
    { value: 'gender_interaction', label: 'Appropriate gender interaction guidelines' }
  ];

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-semibold text-foreground mb-2">
          Religious Background
        </h2>
        <p className="text-muted-foreground">
          Help us understand your Islamic practices and preferences for better matching.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Select
          label="Religiosity Level"
          options={religiositylevelOptions}
          value={formData?.religiosity || ''}
          onChange={(value) => handleInputChange('religiosity', value)}
          error={errors?.religiosity}
          required
          placeholder="Select your level"
          description="How would you describe your Islamic practice?"
        />

        <Select
          label="Sect Preference"
          options={sectOptions}
          value={formData?.sect || ''}
          onChange={(value) => handleInputChange('sect', value)}
          error={errors?.sect}
          required
          placeholder="Select sect"
        />

        <Select
          label="Madhhab (School of Thought)"
          options={madhhabOptions}
          value={formData?.madhhab || ''}
          onChange={(value) => handleInputChange('madhhab', value)}
          error={errors?.madhhab}
          placeholder="Select madhhab"
          description="Optional - your preferred Islamic jurisprudence"
        />

        <Select
          label="Prayer Frequency"
          options={prayerFrequencyOptions}
          value={formData?.prayerFrequency || ''}
          onChange={(value) => handleInputChange('prayerFrequency', value)}
          error={errors?.prayerFrequency}
          required
          placeholder="Select frequency"
        />

        {formData?.gender === 'female' && (
          <Select
            label="Hijab Practice"
            options={hijabPreferenceOptions}
            value={formData?.hijabPreference || ''}
            onChange={(value) => handleInputChange('hijabPreference', value)}
            error={errors?.hijabPreference}
            placeholder="Select preference"
            description="Your current hijab practice"
          />
        )}

        <Select
          label="Guardian Involvement Preference"
          options={guardianInvolvementOptions}
          value={formData?.guardianInvolvement || ''}
          onChange={(value) => handleInputChange('guardianInvolvement', value)}
          error={errors?.guardianInvolvement}
          required
          placeholder="Select level"
          description="How involved should your guardian be?"
        />
      </div>
      <div className="space-y-4">
        <div>
          <label className="text-sm font-medium text-foreground mb-3 block">
            Halal Practices <span className="text-error">*</span>
          </label>
          <p className="text-xs text-muted-foreground mb-4">
            Select the Islamic practices that are important to you
          </p>
          <div className="grid grid-cols-1 gap-3">
            {halalPractices?.map((practice) => (
              <Checkbox
                key={practice?.value}
                label={practice?.label}
                checked={(formData?.halalPractices || [])?.includes(practice?.value)}
                onChange={(e) => handleHalalPracticeChange(practice?.value, e?.target?.checked)}
              />
            ))}
          </div>
          {errors?.halalPractices && (
            <p className="text-sm text-error mt-2">{errors?.halalPractices}</p>
          )}
        </div>
      </div>
      <div className="bg-primary/5 p-4 rounded-lg border border-primary/20">
        <div className="flex items-start space-x-3">
          <Icon name="Heart" size={20} className="text-primary flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="text-sm font-medium text-foreground mb-1">Islamic Matrimony Principles</h4>
            <p className="text-xs text-muted-foreground">
              Our platform follows Islamic guidelines for marriage (Nikah) with respect for different levels 
              of religious practice. We believe in supporting each person's journey toward spiritual growth 
              within marriage, following the Sunnah of Prophet Muhammad (PBUH).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReligiousPreferencesStep;