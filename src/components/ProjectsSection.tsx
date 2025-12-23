import React from 'react';
import SectionTitle from './SectionTitle';
import type { Project } from '../data'; // Import interfaces

interface ProjectsSectionProps {
  projectsData: Project[];
  isDarkMode: boolean;
  themeClasses: { [key: string]: string };
}

const ProjectsSection: React.FC<ProjectsSectionProps> = ({ projectsData, isDarkMode, themeClasses }) => {
  return (
    <section id="projects" className={`py-20 px-6 md:px-12 ${isDarkMode ? 'bg-gradient-to-br from-gray-800 to-gray-900' : 'bg-gradient-to-br from-gray-50 to-gray-100'}`}>
      <div className="max-w-5xl mx-auto">
        <SectionTitle title="Projects" isDarkMode={isDarkMode} />
        {projectsData.map((project, index) => (
          <div key={index} className={`${themeClasses.cardBg} p-8 rounded-lg shadow-lg mb-8`}>
            <h3 className={`text-2xl font-semibold ${themeClasses.textPrimary} mb-4`}>
              {project.title}
            </h3>
            <ul className={`list-disc list-inside space-y-3 ${themeClasses.textSecondary}`}>
              {project.description.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
            {project.githubLink && (
              <div className="mt-6 flex space-x-4">
                <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className={`${themeClasses.accentColor} hover:underline flex items-center`}>
                  <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.47715 2 2 6.47715 2 12C2 16.42 4.8588 20.18 8.8387 21.504C9.3387 21.615 9.5587 21.258 9.5587 20.941C9.5587 20.656 9.5487 19.891 9.5437 18.891C6.2057 19.505 5.5017 17.162 5.5017 17.162C4.9557 15.775 4.1657 15.406 4.1657 15.406C3.0757 14.661 4.2057 14.646 4.2057 14.646C5.4107 14.73 6.0387 15.885 6.0387 15.885C7.1087 17.719 8.8357 17.188 9.5187 16.881C9.6257 16.206 9.8887 15.728 10.1787 15.406C7.5137 15.153 4.8537 14.004 4.8537 9.991C4.8537 8.901 5.2437 8.01 5.8837 7.318C5.7807 7.065 5.4377 5.845 6.0887 4.193C6.0887 4.193 7.0967 3.87 9.3997 5.101C10.3567 4.835 11.3827 4.702 12.3997 4.702C13.4167 4.702 14.4427 4.835 15.3997 5.101C17.6997 3.87 18.7077 4.193 18.7077 4.193C19.3587 5.845 19.0157 7.065 18.9127 7.318C19.5527 8.01 19.9427 8.901 19.9427 9.991C19.9427 14.004 17.2827 15.153 14.6177 15.406C14.9767 15.775 15.2957 16.386 15.2957 17.319C15.2957 18.923 15.2807 20.218 15.2807 20.614C15.2807 20.937 15.4907 21.311 15.9907 21.491C19.9577 20.179 22.8157 16.42 22.8157 12C22.8157 6.47715 18.3387 2 12 2Z"/>
                  </svg>
                  GitHub Repository
                </a>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProjectsSection;
