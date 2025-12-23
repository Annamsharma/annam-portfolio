import React from 'react';
import SectionTitle from './SectionTitle';
import type { Skill } from '../data'; // Import interfaces

interface SkillsSectionProps {
  skillsData: Skill[];
  isDarkMode: boolean;
  themeClasses: { [key: string]: string };
}

const SkillsSection: React.FC<SkillsSectionProps> = ({ skillsData, isDarkMode, themeClasses }) => {
  return (
    <section id="skills" className={`py-20 px-6 md:px-12 ${isDarkMode ? 'bg-gradient-to-br from-gray-900 to-gray-800' : 'bg-gradient-to-br from-gray-100 to-gray-50'}`}>
      <div className="max-w-5xl mx-auto">
        <SectionTitle title="My Skills" isDarkMode={isDarkMode} />
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 justify-items-center">
          {skillsData.map((skill, index) => (
            <div key={index} className={`w-28 h-28 ${themeClasses.skillCardBg} rounded-lg shadow-lg flex flex-col items-center justify-center p-2 transition-transform transform hover:scale-105 hover:shadow-xl ${themeClasses.skillCardBorder} relative overflow-hidden`}>
              {/* Background glow/border effect */}
              <div className="absolute inset-0 rounded-lg" style={{
                background: isDarkMode ? 'linear-gradient(45deg, rgba(255,165,0,0.2) 0%, rgba(0,0,0,0) 50%, rgba(255,165,0,0.2) 100%)' : 'linear-gradient(45deg, rgba(255,100,0,0.2) 0%, rgba(255,255,255,0) 50%, rgba(255,100,0,0.2) 100%)',
                filter: 'blur(10px)',
                zIndex: 0,
                opacity: 0.3,
                transition: 'opacity 0.3s ease-in-out'
              }}></div>
              <div className="relative z-10 text-center">
                {/* Icon/Short name */}
                <div className={`text-4xl font-bold ${themeClasses.accentColor} mb-1`}>
                  {skill.icon}
                </div>
                {/* Full skill name */}
                <p className={`text-xs ${themeClasses.textSecondary} text-center px-1`}>{skill.name}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
