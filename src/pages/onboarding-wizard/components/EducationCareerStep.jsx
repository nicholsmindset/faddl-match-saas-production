import React from 'react';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const EducationCareerStep = ({ formData, updateFormData, errors }) => {
  const educationLevelOptions = [
    { value: 'secondary', label: 'Secondary School / O-Levels' },
    { value: 'junior_college', label: 'Junior College / A-Levels' },
    { value: 'polytechnic', label: 'Polytechnic Diploma' },
    { value: 'university', label: 'University Degree' },
    { value: 'postgraduate', label: 'Postgraduate / Masters' },
    { value: 'doctorate', label: 'Doctorate / PhD' },
    { value: 'professional', label: 'Professional Certification' },
    { value: 'other', label: 'Other' }
  ];

  const occupationCategoryOptions = [
    { value: 'education', label: 'Education & Training' },
    { value: 'healthcare', label: 'Healthcare & Medical' },
    { value: 'business', label: 'Business & Finance' },
    { value: 'technology', label: 'Technology & IT' },
    { value: 'engineering', label: 'Engineering & Technical' },
    { value: 'government', label: 'Government & Public Service' },
    { value: 'legal', label: 'Legal & Law' },
    { value: 'arts_media', label: 'Arts & Media' },
    { value: 'hospitality', label: 'Hospitality & Tourism' },
    { value: 'retail', label: 'Retail & Sales' },
    { value: 'homemaker', label: 'Homemaker' },
    { value: 'student', label: 'Student' },
    { value: 'unemployed', label: 'Currently Unemployed' },
    { value: 'other', label: 'Other' }
  ];

  const workArrangementOptions = [
    { value: 'full_time', label: 'Full-time employment' },
    { value: 'part_time', label: 'Part-time employment' },
    { value: 'freelance', label: 'Freelance / Contract work' },
    { value: 'business_owner', label: 'Business owner / Entrepreneur' },
    { value: 'homemaker', label: 'Homemaker' },
    { value: 'student', label: 'Student' },
    { value: 'retired', label: 'Retired' },
    { value: 'seeking', label: 'Seeking employment' }
  ];

  const incomeRangeOptions = [
    { value: 'prefer_not_say', label: 'Prefer not to say' },
    { value: 'below_2000', label: 'Below SGD 2,000' },
    { value: '2000_4000', label: 'SGD 2,000 - 4,000' },
    { value: '4000_6000', label: 'SGD 4,000 - 6,000' },
    { value: '6000_8000', label: 'SGD 6,000 - 8,000' },
    { value: '8000_10000', label: 'SGD 8,000 - 10,000' },
    { value: 'above_10000', label: 'Above SGD 10,000' }
  ];

  const handleInputChange = (field, value) => {
    updateFormData({ [field]: value });
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-semibold text-foreground mb-2">
          Education & Career
        </h2>
        <p className="text-muted-foreground">
          Share your educational background and professional information.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Select
          label="Highest Education Level"
          options={educationLevelOptions}
          value={formData?.educationLevel || ''}
          onChange={(value) => handleInputChange('educationLevel', value)}
          error={errors?.educationLevel}
          required
          placeholder="Select education level"
        />

        <Input
          label="Field of Study"
          type="text"
          placeholder="e.g., Computer Science, Business Administration"
          value={formData?.fieldOfStudy || ''}
          onChange={(e) => handleInputChange('fieldOfStudy', e?.target?.value)}
          error={errors?.fieldOfStudy}
          description="Your major or area of specialization"
        />

        <Input
          label="Institution Name"
          type="text"
          placeholder="e.g., National University of Singapore"
          value={formData?.institution || ''}
          onChange={(e) => handleInputChange('institution', e?.target?.value)}
          error={errors?.institution}
          description="School, university, or training institution"
        />

        <Select
          label="Occupation Category"
          options={occupationCategoryOptions}
          value={formData?.occupationCategory || ''}
          onChange={(value) => handleInputChange('occupationCategory', value)}
          error={errors?.occupationCategory}
          required
          placeholder="Select category"
        />

        <Input
          label="Job Title"
          type="text"
          placeholder="e.g., Software Engineer, Teacher, Manager"
          value={formData?.jobTitle || ''}
          onChange={(e) => handleInputChange('jobTitle', e?.target?.value)}
          error={errors?.jobTitle}
          description="Your current or most recent position"
        />

        <Input
          label="Company/Organization"
          type="text"
          placeholder="e.g., Ministry of Education, DBS Bank"
          value={formData?.company || ''}
          onChange={(e) => handleInputChange('company', e?.target?.value)}
          error={errors?.company}
          description="Where you work or worked"
        />

        <Select
          label="Work Arrangement"
          options={workArrangementOptions}
          value={formData?.workArrangement || ''}
          onChange={(value) => handleInputChange('workArrangement', value)}
          error={errors?.workArrangement}
          required
          placeholder="Select arrangement"
        />

        <Select
          label="Monthly Income Range"
          options={incomeRangeOptions}
          value={formData?.incomeRange || ''}
          onChange={(value) => handleInputChange('incomeRange', value)}
          error={errors?.incomeRange}
          placeholder="Select range"
          description="Optional - helps with compatibility matching"
        />
      </div>
      <div className="space-y-4">
        <Input
          label="Career Goals & Aspirations"
          type="text"
          placeholder="Describe your professional goals and future plans"
          value={formData?.careerGoals || ''}
          onChange={(e) => handleInputChange('careerGoals', e?.target?.value)}
          error={errors?.careerGoals}
          description="Optional - share your professional ambitions"
        />

        <Input
          label="Work-Life Balance Preferences"
          type="text"
          placeholder="How do you balance career and personal life?"
          value={formData?.workLifeBalance || ''}
          onChange={(e) => handleInputChange('workLifeBalance', e?.target?.value)}
          error={errors?.workLifeBalance}
          description="Optional - your approach to balancing work and family"
        />
      </div>
      <div className="bg-muted/50 p-4 rounded-lg">
        <div className="flex items-start space-x-3">
          <div className="w-5 h-5 rounded-full bg-success/10 flex items-center justify-center flex-shrink-0 mt-0.5">
            <div className="w-2 h-2 rounded-full bg-success"></div>
          </div>
          <div>
            <h4 className="text-sm font-medium text-foreground mb-1">Career & Family Balance</h4>
            <p className="text-xs text-muted-foreground">
              Islam encourages both men and women to seek knowledge and contribute to society. 
              Share your career information to help find someone who supports your professional 
              goals while building a strong Islamic family together.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EducationCareerStep;