import React, { useState, useEffect, useRef } from 'react';
import HeroSection from './components/HeroSection';
import SkillsTagsSection from './components/SkillsTagsSection';
import AboutMeSection from './components/AboutMeSection';
import ExperienceSection from './components/ExperienceSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import EducationSection from './components/EducationSection';
import ContactSection from './components/ContactSection';

// Import the data from the TypeScript file
import portfolioData from './data';
import type { PortfolioData } from './data'; // Import the interface for type safety
 // Import the interface for type safety

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true); // State for theme mode
  const [displayedName, setDisplayedName] = useState<string>('');
  const typeIndexRef = useRef<number>(0);

  // Destructure data from the imported TS file
  const { personalInfo, aboutMe, skills, experience, projects, education }: PortfolioData = portfolioData;

  // Typing animation effect for hero section
  useEffect(() => {
    const nameToType = personalInfo.name; // Use name from data.ts

    const type = () => {
      if (typeIndexRef.current <= nameToType.length) {
        setDisplayedName(nameToType.substring(0, typeIndexRef.current));
        typeIndexRef.current++;
      } else {
        // Reset for loop: clear name, then restart typing
        setDisplayedName('');
        typeIndexRef.current = 0;
      }
    };

    // Only start typing if the component is mounted and we intend to type
    const timer = setInterval(type, 200); // Typing speed increased to 200ms for slower animation

    return () => clearInterval(timer);
  }, [personalInfo.name]); // Dependency array: re-run if name changes

  // Scroll spy to update active section
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'experience', 'skills', 'projects', 'education', 'contact'];
      const scrollPosition = window.scrollY + 100; // Add offset for navbar

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Smooth scrolling to sections
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const navbarHeight = 80; // Height of the fixed navbar
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navbarHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setActiveSection(id);
    }
  };

  // Function to toggle theme mode
  const toggleTheme = () => {
    setIsDarkMode(prevMode => !prevMode);
  };

  // Dynamic theme classes
  const themeClasses: { [key: string]: string } = {
    bodyBg: isDarkMode ? 'bg-gray-900' : 'bg-gray-100',
    textPrimary: isDarkMode ? 'text-gray-100' : 'text-gray-900',
    textSecondary: isDarkMode ? 'text-gray-300' : 'text-gray-700',
    navBg: isDarkMode ? 'bg-gray-800' : 'bg-white',
    navShadow: isDarkMode ? 'shadow-lg' : 'shadow-md',
    cardBg: isDarkMode ? 'bg-gray-800' : 'bg-white',
    cardBorder: isDarkMode ? 'border-gray-700' : 'border-gray-200',
    accentColor: isDarkMode ? 'text-orange-500' : 'text-orange-600',
    buttonPrimaryBg: isDarkMode ? 'bg-orange-500 hover:bg-orange-600' : 'bg-orange-600 hover:bg-orange-700',
    buttonPrimaryText: 'text-white',
    buttonSecondaryBorder: isDarkMode ? 'border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white' : 'border-orange-600 text-orange-600 hover:bg-orange-600 hover:text-white',
    resumeButtonBg: isDarkMode ? 'bg-gray-700 border-gray-600 hover:bg-gray-600' : 'bg-gray-200 border-gray-300 hover:bg-gray-300',
    resumeButtonText: isDarkMode ? 'text-gray-200' : 'text-gray-700',
    timelineBorder: isDarkMode ? 'border-orange-500' : 'border-orange-600',
    timelineDotBg: isDarkMode ? 'bg-orange-500 border-gray-900' : 'bg-orange-600 border-gray-100',
    skillCardBg: isDarkMode ? 'bg-gray-800' : 'bg-white',
    skillCardBorder: isDarkMode ? 'border-gray-700' : 'border-gray-200',
    footerBg: isDarkMode ? 'bg-gray-800' : 'bg-white',
    footerBorder: isDarkMode ? 'border-gray-700' : 'border-gray-200',
  };


  return (
    <div className={`min-h-screen ${themeClasses.bodyBg} ${themeClasses.textPrimary} font-inter transition-colors duration-500`}>
      {/* Navigation Bar */}
      <nav className={`fixed top-0 left-0 right-0 ${themeClasses.navBg} ${themeClasses.navShadow} z-50 py-4 px-6 md:px-12 flex justify-between items-center`}>
        <div className="text-xl font-bold text-white">{personalInfo.name}</div>
        <ul className="flex items-center space-x-6 md:space-x-10">
          {['home', 'about', 'experience', 'skills', 'projects', 'education', 'contact'].map((section) => (
            <li key={section}>
              <button
                onClick={() => scrollToSection(section)}
                className={`text-lg font-medium transition-colors duration-300 ${
                  activeSection === section
                    ? themeClasses.accentColor + ' border-b-2 ' + (isDarkMode ? 'border-orange-500' : 'border-orange-600')
                    : (isDarkMode ? 'text-gray-300 hover:text-orange-500' : 'text-gray-700 hover:text-orange-600')
                } focus:outline-none`}
              >
                {section.charAt(0).toUpperCase() + section.slice(1)}
              </button>
            </li>
          ))}
          {/* Theme Toggle Button */}
          <li>
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-full transition-colors duration-300 focus:outline-none focus:ring-2 ${isDarkMode ? 'text-yellow-400 hover:bg-gray-700 focus:ring-yellow-300' : 'text-blue-600 hover:bg-gray-200 focus:ring-blue-400'}`}
              aria-label="Toggle theme"
            >
              {isDarkMode ? (
                // Moon Icon for Dark Mode
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z"></path>
                </svg>
              ) : (
                // Sun Icon for Light Mode
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="5"></circle>
                  <line x1="12" y1="1" x2="12" y2="3"></line>
                  <line x1="12" y1="21" x2="12" y2="23"></line>
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                  <line x1="1" y1="12" x2="3" y2="12"></line>
                  <line x1="21" y1="12" x2="23" y2="12"></line>
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
                </svg>
              )}
            </button>
          </li>
        </ul>
      </nav>

      <main className="pt-20"> {/* Padding to account for fixed nav */}

        <HeroSection
          personalInfo={personalInfo}
          displayedName={displayedName}
          isDarkMode={isDarkMode}
          themeClasses={themeClasses}
          scrollToSection={scrollToSection}
        />

        <SkillsTagsSection
          skills={skills}
          isDarkMode={isDarkMode}
        />

        <AboutMeSection
          aboutMeData={aboutMe}
          isDarkMode={isDarkMode}
          themeClasses={themeClasses}
        />

        <ExperienceSection
          experienceData={experience}
          isDarkMode={isDarkMode}
          themeClasses={themeClasses}
        />

        <SkillsSection
          skillsData={skills}
          isDarkMode={isDarkMode}
          themeClasses={themeClasses}
        />

        <ProjectsSection
          projectsData={projects}
          isDarkMode={isDarkMode}
          themeClasses={themeClasses}
        />

        <EducationSection
          educationData={education}
          isDarkMode={isDarkMode}
          themeClasses={themeClasses}
        />

        <ContactSection
          personalInfo={personalInfo}
          isDarkMode={isDarkMode}
          themeClasses={themeClasses}
        />

        {/* Footer */}
        <footer className={`py-8 text-center text-sm ${themeClasses.footerBg} ${themeClasses.footerBorder}`}>
          <p className={`${themeClasses.textSecondary}`}>&copy; {new Date().getFullYear()} {personalInfo.name}. All rights reserved.</p>
          <p className={`${themeClasses.textSecondary}`}>Built with React and Tailwind CSS.</p>
        </footer>
      </main>
    </div>
  );
};

export default App;
