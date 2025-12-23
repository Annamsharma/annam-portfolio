import React from 'react';
import SectionTitle from './SectionTitle';
import type { AboutMe } from '../data'; // Import interfaces

interface AboutMeSectionProps {
  aboutMeData: AboutMe;
  isDarkMode: boolean;
  themeClasses: { [key: string]: string };
}

const AboutMeSection: React.FC<AboutMeSectionProps> = ({ aboutMeData, isDarkMode, themeClasses }) => {
  return (
    <section id="about" className={`py-20 px-6 md:px-12 ${isDarkMode ? 'bg-gradient-to-br from-gray-900 to-gray-800' : 'bg-gradient-to-br from-gray-100 to-gray-50'}`}>
      <div className="max-w-5xl mx-auto">
        <SectionTitle title="About Me" isDarkMode={isDarkMode} />
        <div className="flex flex-col md:flex-row items-center md:space-x-10">
          <div className="md:w-1/3 mb-8 md:mb-0">
            <img
              src="annam1.jpg"
              alt="Annam Kumar"
              className={`rounded-full shadow-lg w-60 h-60 object-cover mx-auto md:mx-0 border-4 ${isDarkMode ? 'border-orange-500' : 'border-orange-600'}`}
            />
          </div>
          <div className={`md:w-2/3 text-lg leading-relaxed ${themeClasses.textSecondary}`}>
            {aboutMeData.summary.map((paragraph, index) => (
              <p key={index} className="mb-4">{paragraph}</p>
            ))}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-8 text-center">
              {aboutMeData.stats.map((stat, index) => (
                <div key={index} className={`${themeClasses.cardBg} p-4 rounded-lg shadow-md`}>
                  <p className={`text-3xl font-bold ${themeClasses.accentColor}`}>{stat.value}</p>
                  <p className={`${themeClasses.textSecondary}`}>{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMeSection;
