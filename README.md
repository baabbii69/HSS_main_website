# Hawi Software Solutions Website

A professional React + TypeScript website for Hawi Software Solutions, built with modern web technologies and best practices.

## 🚀 Features

- **React 18** with TypeScript for type safety
- **Tailwind CSS** for utility-first styling
- **Component-based architecture** for maintainability
- **Responsive design** with mobile-first approach
- **Dynamic content** through data-driven components
- **CMS-ready** structure for easy content management
- **Modern UI/UX** with smooth animations and interactions

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript
- **Styling**: Tailwind CSS, PostCSS
- **Icons**: Lucide React
- **Build Tool**: Create React App
- **Package Manager**: npm

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── About.tsx       # About section component
│   ├── BackgroundGradients.tsx # Background effects
│   ├── CaseStudies.tsx # Case studies section
│   ├── Contact.tsx     # Contact form and info
│   ├── Footer.tsx      # Footer component
│   ├── Header.tsx      # Navigation header
│   ├── Hero.tsx        # Hero section with 3D showcase
│   ├── Process.tsx     # Process timeline
│   ├── Products.tsx    # Products showcase
│   ├── Services.tsx    # Services grid
│   └── WhyUs.tsx       # Why choose us section
├── data/               # Data and content
│   └── index.ts        # All content data and interfaces
├── App.tsx             # Main application component
├── index.tsx           # Application entry point
└── index.css           # Global styles and Tailwind imports
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd hss-website
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start development server**

   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
```

The build files will be created in the `build/` directory.

## 🎨 Customization

### Content Management

All content is stored in `src/data/index.ts`. To update content:

1. **Company Information**: Modify the `companyInfo` object
2. **Services**: Update the `services` array
3. **Products**: Edit the `products` array
4. **Process Steps**: Modify the `processSteps` array
5. **Contact Information**: Update the `contactInfo` array

### Styling

- **Tailwind CSS**: All styling uses Tailwind utility classes
- **Custom Colors**: Extended color palette in `tailwind.config.js`
- **Responsive Design**: Mobile-first approach with responsive breakpoints

### Adding New Components

1. Create a new component in `src/components/`
2. Export it as the default export
3. Import and add it to `App.tsx`
4. Follow the existing component patterns and TypeScript interfaces

## 🔧 Development

### Available Scripts

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests
- `npm run eject` - Eject from Create React App (not recommended)

### Code Quality

- **TypeScript**: Strict type checking enabled
- **ESLint**: Code linting with React and TypeScript rules
- **Prettier**: Code formatting (if configured)
- **Component Structure**: Functional components with hooks
- **Props Interface**: TypeScript interfaces for all component props

### Best Practices

- Use TypeScript interfaces for all data structures
- Keep components small and focused
- Use Tailwind utility classes instead of inline styles
- Follow the established naming conventions
- Make components responsive and accessible

## 📱 Responsive Design

The website is built with a mobile-first approach:

- **Mobile**: Optimized for small screens
- **Tablet**: Responsive grid layouts
- **Desktop**: Full-featured experience with hover effects

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

This project is proprietary software for Hawi Software Solutions.

## 🤝 Contributing

For internal development team use only. Please follow the established coding standards and component patterns.

## 📞 Support

For technical support or questions, contact the development team at Hawi Software Solutions.

---

**Built with ❤️ by Hawi Software Solutions**
