import React from 'react';
import type { Skill } from '../data'; // Import interfaces

interface SkillsTagsSectionProps {
  skills: Skill[];
  isDarkMode: boolean;
}

const SkillsTagsSection: React.FC<SkillsTagsSectionProps> = ({ skills, isDarkMode }) => {
  return (
    <section className={`py-8 px-6 md:px-12 ${isDarkMode ? 'bg-gray-800' : 'bg-white'} border-b ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
      <div className="max-w-5xl mx-auto flex flex-wrap justify-center md:justify-start gap-4">
        {skills.map((skill, index) => (
          <span key={index} className={`${isDarkMode ? 'bg-gray-700 text-gray-200' : 'bg-gray-200 text-gray-700'} px-4 py-2 rounded-full text-sm font-medium shadow-md`}>
            {skill.name}
          </span>
        ))}
      </div>
    </section>
  );
};

export default SkillsTagsSection;
