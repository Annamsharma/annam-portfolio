# Annam Kumar - Portfolio Website

# Live Preview
https://annam-portfolio.vercel.app/

[![React](https://img.shields.io/badge/React-19.1.0-blue.svg)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8.3-blue.svg)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-7.0.0-purple.svg)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.1.11-38B2AC.svg)](https://tailwindcss.com/)

A modern, responsive portfolio website showcasing my professional experience, skills, projects, and education. Built with React, TypeScript, Vite, and Tailwind CSS.

## 🌟 Features

- **Responsive Design**: Fully optimized for desktop, tablet, and mobile devices
- **Dark/Light Mode**: Toggle between dark and light themes
- **Smooth Scrolling**: Seamless navigation with auto-scroll to sections
- **Typing Animation**: Dynamic name typing effect on hero section
- **Scroll Spy**: Active section highlighting in navigation
- **Modern UI/UX**: Clean, professional design with smooth transitions
- **Docker Support**: Containerized deployment with Nginx
- **Type-Safe**: Built with TypeScript for enhanced code quality

## 🚀 Tech Stack

- **Frontend Framework**: React 19.1.0
- **Language**: TypeScript 5.8.3
- **Build Tool**: Vite 7.0.0
- **Styling**: Tailwind CSS 4.1.11
- **Deployment**: Docker + Nginx
- **Code Quality**: ESLint

## 📂 Project Structure

```
annam-portfolio-main/
├── public/              # Static assets
├── src/
│   ├── components/      # React components
│   │   ├── AboutMeSection.tsx
│   │   ├── ContactSection.tsx
│   │   ├── EducationSection.tsx
│   │   ├── ExperienceSection.tsx
│   │   ├── HeroSection.tsx
│   │   ├── ProjectsSection.tsx
│   │   ├── SectionTitle.tsx
│   │   ├── SkillsSection.tsx
│   │   └── SkillsTagsSection.tsx
│   ├── App.tsx          # Main application component
│   ├── data.ts          # Portfolio data and interfaces
│   ├── main.tsx         # Application entry point
│   └── index.css        # Global styles
├── Dockerfile           # Docker configuration
├── docker-compose.yml   # Docker Compose setup
├── nginx.conf          # Nginx server configuration
├── package.json        # Project dependencies
└── README.md           # Project documentation
```

## 🛠️ Installation & Setup

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Docker (optional, for containerized deployment)

### Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/annamkumar/annam-portfolio-main.git
   cd annam-portfolio-main
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5173`

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Preview production build**
   ```bash
   npm run preview
   ```

### Docker Deployment

1. **Build Docker image**
   ```bash
   docker build -t annam-portfolio .
   ```

2. **Run container**
   ```bash
   docker run -p 3000:80 annam-portfolio
   ```

3. **Or use Docker Compose**
   ```bash
   docker-compose up -d
   ```
   The application will be available at `http://localhost:3000`

## 📝 Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build production-ready application |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint for code quality checks |

## 🎨 Customization

### Update Portfolio Content

Edit the `src/data.ts` file to update:
- Personal information
- Professional summary
- Work experience
- Skills
- Projects
- Education

### Theme Customization

Modify theme colors and styles in:
- `tailwind.config.js` - Tailwind configuration
- `src/App.tsx` - Theme classes and color schemes

## 🐳 Docker Configuration

The project includes optimized Docker setup:
- **Multi-stage build** for minimal image size (~25MB)
- **Nginx** as production server
- **Gzip compression** enabled
- **Static asset caching** (1 year)
- **Security headers** configured
- **Client-side routing** support

## 📱 Sections

1. **Home/Hero** - Introduction with typing animation
2. **Skills Tags** - Quick overview of technologies
3. **About Me** - Professional summary and statistics
4. **Experience** - Work history timeline
5. **Skills** - Detailed skills showcase
6. **Projects** - Portfolio projects with descriptions
7. **Education** - Academic background
8. **Contact** - Get in touch section

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

This project is open source and available for personal use.

## 👤 Author

**Annam Kumar**
- Email: annamkumar07@gmail.com
- LinkedIn: [linkedin.com/in/annam-kumar](https://linkedin.com/in/annam-kumar)
- GitHub: [github.com/annamkumar](https://github.com/annamkumar)

---

**Last Updated**: December 2025
