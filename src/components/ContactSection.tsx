import React from 'react';
import SectionTitle from './SectionTitle';
import type { PersonalInfo } from '../data'; // Import interfaces

interface ContactSectionProps {
  personalInfo: PersonalInfo;
  isDarkMode: boolean;
  themeClasses: { [key: string]: string };
}

const ContactSection: React.FC<ContactSectionProps> = ({ personalInfo, isDarkMode, themeClasses }) => {
  return (
    <section id="contact" className={`py-20 px-6 md:px-12 ${isDarkMode ? 'bg-gradient-to-br from-gray-800 to-gray-900' : 'bg-gradient-to-br from-gray-50 to-gray-100'}`}>
      <div className="max-w-3xl mx-auto text-center">
        <SectionTitle title="Get in Touch" isDarkMode={isDarkMode} />
        <p className={`text-lg ${themeClasses.textSecondary} mb-8`}>
          I'm always open to new opportunities and collaborations. Feel free to reach out!
        </p>
        <div className="flex flex-col items-center space-y-6">
          <a href={`mailto:${personalInfo.email}`} className={`${themeClasses.accentColor} text-xl md:text-2xl font-medium hover:underline flex items-center`}>
            <svg className="w-7 h-7 mr-3" fill="currentColor" viewBox="0 0 24 24">
              <path d="M2.003 5.884L10 9.882l-7.997 3.998A2 2 0 010 12V6a2 2 0 012.003-1.884zM24 12v6a2 2 0 01-2 2H2a2 2 0 01-2-2V6a2 2 0 012-2h20a2 2 0 012 2v6zm-2 0l-7.997-3.998L22 5.884V12zM12 11.5l-8.5-4.25L2 8.25V16h20V8.25l-1.5-1.25L12 11.5z"/>
            </svg>
            {personalInfo.email}
          </a>
          <a href={`tel:${personalInfo.phone.replace(/\s/g, '')}`} className={`${themeClasses.accentColor} text-xl md:text-2xl font-medium hover:underline flex items-center`}>
            <svg className="w-7 h-7 mr-3" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.46.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
            </svg>
            {personalInfo.phone}
          </a>
          <div className="flex space-x-6 mt-6">
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className={`${themeClasses.textSecondary} hover:${isDarkMode ? 'text-orange-500' : 'text-orange-600'} transition-colors duration-300`}>
              <svg className="w-9 h-9" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" />
              </svg>
            </a>
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className={`${themeClasses.textSecondary} hover:${isDarkMode ? 'text-orange-500' : 'text-orange-600'} transition-colors duration-300`}>
              <svg className="w-9 h-9" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.47715 2 2 6.47715 2 12C2 16.42 4.8588 20.18 8.8387 21.504C9.3387 21.615 9.5587 21.258 9.5587 20.941C9.5587 20.656 9.5487 19.891 9.5437 18.891C6.2057 19.505 5.5017 17.162 5.5017 17.162C4.9557 15.775 4.1657 15.406 4.1657 15.406C3.0757 14.661 4.2057 14.646 4.2057 14.646C5.4107 14.73 6.0387 15.885 6.0387 15.885C7.1087 17.719 8.8357 17.188 9.5187 16.881C9.6257 16.206 9.8887 15.728 10.1787 15.406C7.5137 15.153 4.8537 14.004 4.8537 9.991C4.8537 8.901 5.2437 8.01 5.8837 7.318C5.7807 7.065 5.4377 5.845 6.0887 4.193C6.0887 4.193 7.0967 3.87 9.3997 5.101C10.3567 4.835 11.3827 4.702 12.3997 4.702C13.4167 4.702 14.4427 4.835 15.3997 5.101C17.6997 3.87 18.7077 4.193 18.7077 4.193C19.3587 5.845 19.0157 7.065 18.9127 7.318C19.5527 8.01 19.9427 8.901 19.9427 9.991C19.9427 14.004 17.2827 15.153 14.6177 15.406C14.9767 15.775 15.2957 16.386 15.2957 17.319C15.2957 18.923 15.2807 20.218 15.2807 20.614C15.2807 20.937 15.4907 21.311 15.9907 21.491C19.9577 20.179 22.8157 16.42 22.8157 12C22.8157 6.47715 18.3387 2 12 2Z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
