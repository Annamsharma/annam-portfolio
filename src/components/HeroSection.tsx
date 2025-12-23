import React from "react";
import type { PersonalInfo } from "../data"; // Import interfaces

interface HeroSectionProps {
  personalInfo: PersonalInfo;
  displayedName: string;
  isDarkMode: boolean;
  themeClasses: { [key: string]: string };
  scrollToSection: (id: string) => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({
  personalInfo,
  displayedName,
  isDarkMode,
  themeClasses,
  scrollToSection,
}) => {
  return (
    <section
      id="home"
      className={`relative h-screen flex items-center justify-center p-6 overflow-hidden`}
    >
      {/* Background elements */}
      <div className={`absolute inset-0 flex`}>
        {/* Left dark panel */}
        <div
          className={`w-1/4 ${
            isDarkMode ? "bg-gray-950" : "bg-gray-800"
          } h-full`}
        ></div>
        {/* Right orange/brown panel */}
        <div
          className={`w-3/4 ${
            isDarkMode ? "bg-orange-800" : "bg-orange-600"
          } h-full relative`}
        >
          {/* Large faded "Annam Kumar" text */}
          <div className={`absolute inset-0 flex items-center justify-center`}>
            <span
              className={`text-[12rem] md:text-[20rem] font-extrabold opacity-10 ${
                isDarkMode ? "text-orange-900" : "text-orange-700"
              } select-none`}
              style={{ transform: "rotate(-10deg)", whiteSpace: "nowrap" }}
            >
              {personalInfo.name}
            </span>
          </div>
        </div>
      </div>

      {/* Image for hero section - positioned absolutely within the orange panel */}
      <img
        src="annam1.jpg" // Using the provided image directly
        alt={personalInfo.name}
        className="absolute right-0 bottom-0 h-3/4 md:h-full object-cover object-left-bottom z-0 opacity-70"
        style={{ clipPath: "polygon(25% 0%, 100% 0%, 100% 100%, 0% 100%)" }} // Example clip-path for angular shape
      />

      {/* Content overlay */}
      <div className="relative z-10 text-center md:text-left max-w-4xl mx-auto">
        <h2
          className={`text-3xl md:text-4xl font-semibold mb-2 ${
            isDarkMode ? "text-gray-700" : "text-white"
          }`}
        >
          Hello.
        </h2>{" "}
        <h1
          className={`text-4xl md:text-6xl font-extrabold leading-tight mb-4 ${themeClasses.textPrimary}`}
        >
          I'm {displayedName}
          {/* Blinking cursor for typing effect */}
          <span
            className={`inline-block w-1 h-10 md:h-12 ${
              isDarkMode ? "bg-white" : "bg-gray-800"
            } ml-1 animate-blink`}
          ></span>
        </h1>
        <p
          className={`text-xl md:text-2xl font-light mb-8 ${
            isDarkMode ? "text-white" : "text-gray-900"
          }`}
        >
          {personalInfo.title}
        </p>
        <div className="flex flex-col md:flex-row justify-center md:justify-start space-y-4 md:space-y-0 md:space-x-4">
          <button
            onClick={() => scrollToSection("projects")}
            className={`${themeClasses.buttonPrimaryBg} ${
              themeClasses.buttonPrimaryText
            } px-8 py-3 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 ${
              isDarkMode ? "focus:bg-gray-900" : "focus:ring-orange-500"
            }`}
          >
            View Projects
          </button>
          <button
            onClick={() => scrollToSection("contact")}
            className={`bg-transparent border-2 ${
              isDarkMode ? themeClasses.buttonSecondaryBorder : "border-white"
            } px-8 py-3 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 ${
              isDarkMode ? themeClasses.accentColor : "text-white"
            }`}
          >
            Contact Me
          </button>
          {/* Download Resume Button */}
          <a
            href={personalInfo.resumePdf} // Direct link to the uploaded PDF
            download={`${personalInfo.name.replace(/\s/g, "_")}_Resume.pdf`} // Suggests a filename for download
            className={`${themeClasses.resumeButtonBg} border-2 ${
              isDarkMode ? "border-gray-600" : "border-gray-300"
            } ${
              themeClasses.resumeButtonText
            } px-8 py-3 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center`}
          >
            <svg
              className="w-5 h-5 mr-2"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
            Download Resume
          </a>
        </div>
        <div className="mt-10 flex justify-center md:justify-start space-x-6">
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={`${
              isDarkMode ? "text-white" : "text-black"
            } transition-transform duration-300 transform hover:scale-125`}
          >
            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
              <path
                fillRule="evenodd"
                d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"
                clipRule="evenodd"
              />
            </svg>
          </a>
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className={`${
              isDarkMode ? "text-white" : "text-black"
            } transition-transform duration-300 transform hover:scale-125`}
          >
            <svg className="w-9 h-9" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.47715 2 2 6.47715 2 12C2 16.42 4.8588 20.18 8.8387 21.504C9.3387 21.615 9.5587 21.258 9.5587 20.941C9.5587 20.656 9.5487 19.891 9.5437 18.891C6.2057 19.505 5.5017 17.162 5.5017 17.162C4.9557 15.775 4.1657 15.406 4.1657 15.406C3.0757 14.661 4.2057 14.646 4.2057 14.646C5.4107 14.73 6.0387 15.885 6.0387 15.885C7.1087 17.719 8.8357 17.188 9.5187 16.881C9.6257 16.206 9.8887 15.728 10.1787 15.406C7.5137 15.153 4.8537 14.004 4.8537 9.991C4.8537 8.901 5.2437 8.01 5.8837 7.318C5.7807 7.065 5.4377 5.845 6.0887 4.193C6.0887 4.193 7.0967 3.87 9.3997 5.101C10.3567 4.835 11.3827 4.702 12.3997 4.702C13.4167 4.702 14.4427 4.835 15.3997 5.101C17.6997 3.87 18.7077 4.193 18.7077 4.193C19.3587 5.845 19.0157 7.065 18.9127 7.318C19.5527 8.01 19.9427 8.901 19.9427 9.991C19.9427 14.004 17.2827 15.153 14.6177 15.406C14.9767 15.775 15.2957 16.386 15.2957 17.319C15.2957 18.923 15.2807 20.218 15.2807 20.614C15.2807 20.937 15.4907 21.311 15.9907 21.491C19.9577 20.179 22.8157 16.42 22.8157 12C22.8157 6.47715 18.3387 2 12 2Z" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
