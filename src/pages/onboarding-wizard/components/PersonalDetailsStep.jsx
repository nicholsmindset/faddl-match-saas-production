import React from 'react';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const PersonalDetailsStep = ({ formData, updateFormData, errors }) => {
  const genderOptions = [
    { value: 'male', label: 'Brother (Male)' },
    { value: 'female', label: 'Sister (Female)' }
  ];

  const maritalStatusOptions = [
    { value: 'divorced', label: 'Divorced' },
    { value: 'widowed', label: 'Widowed' }
  ];

  const dependentOptions = [
    { value: 'none', label: 'No children' },
    { value: '1', label: '1 child' },
    { value: '2', label: '2 children' },
    { value: '3', label: '3 children' },
    { value: '4+', label: '4 or more children' }
  ];

  const languageOptions = [
    { value: 'english', label: 'English' },
    { value: 'malay', label: 'Malay' },
    { value: 'indonesian', label: 'Indonesian' },
    { value: 'arabic', label: 'Arabic' },
    { value: 'tamil', label: 'Tamil' },
    { value: 'mandarin', label: 'Mandarin' }
  ];

  const handleInputChange = (field, value) => {
    updateFormData({ [field]: value });
  };

  const handleLanguageChange = (language, checked) => {
    const currentLanguages = formData?.languages || [];
    if (checked) {
      updateFormData({ languages: [...currentLanguages, language] });
    } else {
      updateFormData({ languages: currentLanguages?.filter(lang => lang !== language) });
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-semibold text-foreground mb-2">
          Personal Information
        </h2>
        <p className="text-muted-foreground">
          Let's start with your basic details. All information is kept private and secure.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input
          label="Display Name"
          type="text"
          placeholder="How you'd like to be addressed"
          value={formData?.displayName || ''}
          onChange={(e) => handleInputChange('displayName', e?.target?.value)}
          error={errors?.displayName}
          required
          description="This will be visible to other members"
        />

        <Select
          label="Gender"
          options={genderOptions}
          value={formData?.gender || ''}
          onChange={(value) => handleInputChange('gender', value)}
          error={errors?.gender}
          required
          placeholder="Select your gender"
        />

        <Input
          label="Age"
          type="number"
          placeholder="Your age"
          value={formData?.age || ''}
          onChange={(e) => handleInputChange('age', e?.target?.value)}
          error={errors?.age}
          required
          min="18"
          max="80"
        />

        <Select
          label="Marital Status"
          options={maritalStatusOptions}
          value={formData?.maritalStatus || ''}
          onChange={(value) => handleInputChange('maritalStatus', value)}
          error={errors?.maritalStatus}
          required
          placeholder="Select your status"
        />

        <Select
          label="Children/Dependents"
          options={dependentOptions}
          value={formData?.dependents || ''}
          onChange={(value) => handleInputChange('dependents', value)}
          error={errors?.dependents}
          required
          placeholder="Select number of children"
          description="Include any children under your care"
        />

        <Input
          label="Location in Singapore"
          type="text"
          placeholder="e.g., Jurong West, Tampines"
          value={formData?.location || ''}
          onChange={(e) => handleInputChange('location', e?.target?.value)}
          error={errors?.location}
          required
          description="Your general area for matching purposes"
        />
      </div>
      <div className="space-y-4">
        <div>
          <label className="text-sm font-medium text-foreground mb-3 block">
            Languages Spoken <span className="text-error">*</span>
          </label>
          <p className="text-xs text-muted-foreground mb-4">
            Select all languages you are comfortable communicating in
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {languageOptions?.map((language) => (
              <Checkbox
                key={language?.value}
                label={language?.label}
                checked={(formData?.languages || [])?.includes(language?.value)}
                onChange={(e) => handleLanguageChange(language?.value, e?.target?.checked)}
              />
            ))}
          </div>
          {errors?.languages && (
            <p className="text-sm text-error mt-2">{errors?.languages}</p>
          )}
        </div>
      </div>
      <div className="bg-muted/50 p-4 rounded-lg">
        <div className="flex items-start space-x-3">
          <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
            <div className="w-2 h-2 rounded-full bg-primary"></div>
          </div>
          <div>
            <h4 className="text-sm font-medium text-foreground mb-1">Privacy Notice</h4>
            <p className="text-xs text-muted-foreground">
              Your personal information is protected according to Islamic principles of privacy (Hifz al-'Awrah) 
              and Singapore's PDPA regulations. Only verified members can view your profile details.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PersonalDetailsStep;