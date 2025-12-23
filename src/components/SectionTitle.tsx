import React from 'react';

interface SectionTitleProps {
  title: string;
  isDarkMode: boolean;
}

const SectionTitle: React.FC<SectionTitleProps> = ({ title, isDarkMode }) => {
  return (
    <h2 className={`text-3xl md:text-4xl font-bold mb-8 text-center relative ${isDarkMode ? 'text-gray-100' : 'text-gray-800'}`}>
      {title}
      <span className={`block w-20 h-1 ${isDarkMode ? 'bg-orange-500' : 'bg-orange-600'} mx-auto mt-2 rounded-full`}></span>
    </h2>
  );
};

export default SectionTitle;