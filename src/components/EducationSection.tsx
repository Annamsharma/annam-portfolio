import React from 'react';
import SectionTitle from './SectionTitle';
import type { Education } from '../data'; // Import interfaces

interface EducationSectionProps {
  educationData: Education[];
  isDarkMode: boolean;
  themeClasses: { [key: string]: string };
}

const EducationSection: React.FC<EducationSectionProps> = ({ educationData, isDarkMode, themeClasses }) => {
  return (
    <section id="education" className={`py-20 px-6 md:px-12 ${isDarkMode ? 'bg-gradient-to-br from-gray-900 to-gray-800' : 'bg-gradient-to-br from-gray-100 to-gray-50'}`}>
      <div className="max-w-5xl mx-auto">
        <SectionTitle title="Education" isDarkMode={isDarkMode} />
        <div className="space-y-10">
          {educationData.map((edu, index) => (
            <div key={index} className={`${isDarkMode ? 'bg-gray-900' : 'bg-white'} p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300`}>
              <h3 className={`text-2xl font-semibold ${themeClasses.textPrimary} mb-2`}>
                {edu.degree}
              </h3>
              <p className={`${themeClasses.accentColor} text-lg mb-2`}>{edu.university}</p>
              <p className={`${themeClasses.textSecondary} mb-2`}>{edu.duration}</p>
              <ul className={`list-disc list-inside space-y-1 ${themeClasses.textSecondary}`}>
                {edu.details.map((detail, i) => (
                  <li key={i}>{detail}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
