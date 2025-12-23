import React from 'react';
import SectionTitle from './SectionTitle';
import type { Experience } from '../data'; // Import interfaces

interface ExperienceSectionProps {
  experienceData: Experience[];
  isDarkMode: boolean;
  themeClasses: { [key: string]: string };
}

const ExperienceSection: React.FC<ExperienceSectionProps> = ({ experienceData, isDarkMode, themeClasses }) => {
  return (
    <section id="experience" className={`py-20 px-6 md:px-12 ${isDarkMode ? 'bg-gradient-to-br from-gray-800 to-gray-900' : 'bg-gradient-to-br from-gray-50 to-gray-100'}`}>
      <div className="max-w-5xl mx-auto">
        <SectionTitle title="Work Experience" isDarkMode={isDarkMode} />
        <div className={`relative border-l-4 ${themeClasses.timelineBorder} pl-6 md:pl-12`}>
          {experienceData.map((job, index) => (
            <div key={index} className={`mb-12 relative ${themeClasses.cardBg} p-6 rounded-lg shadow-md`}>
              <div className={`absolute w-4 h-4 ${themeClasses.timelineDotBg} rounded-full -left-8 md:-left-10 top-1.5 border-2 ${isDarkMode ? 'border-gray-900' : 'border-gray-100'}`}></div>
              <h3 className={`text-2xl font-semibold ${themeClasses.textPrimary} mb-2`}>
                {job.title}
              </h3>
              <p className={`${themeClasses.accentColor} text-lg mb-4`}>{job.duration}</p>
              <ul className={`list-disc list-inside space-y-3 ${themeClasses.textSecondary}`}>
                {job.description.map((point, i) => (
                  <li key={i} dangerouslySetInnerHTML={{ __html: point }}></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
