import React from 'react';
import Icon from '../../../components/AppIcon';

const ReligiousInfoSection = ({ profile }) => {
  const {
    sect = "Not specified",
    religiosity = "Not specified",
    prayerFrequency = "Not specified",
    hijabPreference = "Not specified",
    halalObservance = "Not specified",
    islamicEducation = "Not specified",
    mosqueeAttendance = "Not specified",
    quranReading = "Not specified"
  } = profile?.religiousInfo || {};

  const religiousItems = [
    { icon: 'BookOpen', label: 'Sect', value: sect },
    { icon: 'Star', label: 'Religiosity Level', value: religiosity },
    { icon: 'Clock', label: 'Prayer Frequency', value: prayerFrequency },
    { icon: 'Shield', label: 'Hijab Preference', value: hijabPreference },
    { icon: 'Leaf', label: 'Halal Observance', value: halalObservance },
    { icon: 'GraduationCap', label: 'Islamic Education', value: islamicEducation },
    { icon: 'Building', label: 'Mosque Attendance', value: mosqueeAttendance },
    { icon: 'Book', label: 'Quran Reading', value: quranReading }
  ];

  const getReligiosityColor = (level) => {
    switch (level?.toLowerCase()) {
      case 'very religious':
        return 'text-success';
      case 'moderately religious':
        return 'text-warning';
      case 'somewhat religious':
        return 'text-muted-foreground';
      default:
        return 'text-muted-foreground';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center space-x-2 mb-4">
        <Icon name="BookOpen" size={20} className="text-primary" />
        <h3 className="text-lg font-semibold text-foreground">Religious Background</h3>
      </div>
      <div className="space-y-4">
        {/* Religiosity Highlight */}
        <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
          <div className="flex items-center space-x-2">
            <Icon name="Star" size={16} className="text-primary" />
            <span className="text-sm font-medium text-foreground">Religiosity Level</span>
          </div>
          <p className={`text-lg font-semibold mt-1 ${getReligiosityColor(religiosity)}`}>
            {religiosity}
          </p>
        </div>

        {/* Religious Information Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {religiousItems?.slice(1)?.map((item, index) => (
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

        {/* Islamic Lifestyle Indicators */}
        <div className="pt-4 border-t border-border">
          <h4 className="text-sm font-medium text-foreground mb-3">Islamic Lifestyle</h4>
          <div className="flex flex-wrap gap-2">
            {halalObservance !== "Not specified" && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-success/10 text-success">
                <Icon name="Leaf" size={12} className="mr-1" />
                Halal Observant
              </span>
            )}
            {prayerFrequency === "5 times daily" && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary">
                <Icon name="Clock" size={12} className="mr-1" />
                Regular Prayers
              </span>
            )}
            {mosqueeAttendance === "Weekly" && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-accent/10 text-accent">
                <Icon name="Building" size={12} className="mr-1" />
                Active Community
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReligiousInfoSection;