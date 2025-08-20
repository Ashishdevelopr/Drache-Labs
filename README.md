# Clandestine Labs Website Clone

A complete React + Tailwind CSS replica of the [Clandestine Labs website](https://clandestinelabs.xyz/), featuring all the functionality and UI elements from the original site.

## 🚀 Features

- **Complete Website Replica**: Faithful reproduction of the original Clandestine Labs website
- **Modern React 19**: Built with the latest React features and hooks
- **Tailwind CSS**: Responsive design with custom animations and effects
- **Matrix Theme**: Dark, futuristic design with glowing effects and animations
- **Responsive Design**: Mobile-first approach with responsive breakpoints
- **Interactive Components**: Hover effects, animations, and interactive elements
- **Component Architecture**: Modular, reusable React components

## 🛠️ Tech Stack

- **Frontend**: React 19 + Vite
- **Styling**: Tailwind CSS + Custom CSS
- **Build Tool**: Vite
- **Package Manager**: npm
- **Fonts**: Inter + JetBrains Mono (Google Fonts)

## 📁 Project Structure

```
drache-labs/
├── public/                 # Static assets and images
├── src/
│   ├── components/         # React components
│   │   ├── Header.jsx     # Navigation header
│   │   ├── Hero.jsx       # Main landing section
│   │   ├── About.jsx      # System Protocol section
│   │   ├── Features.jsx   # Features showcase
│   │   ├── Integrations.jsx # Technology integrations
│   │   └── Footer.jsx     # Footer with links
│   ├── App.jsx            # Main app component
│   ├── main.jsx           # Entry point
│   └── index.css          # Global styles + Tailwind
├── tailwind.config.js     # Tailwind configuration
├── postcss.config.js      # PostCSS configuration
└── package.json           # Dependencies and scripts
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm (v8 or higher)

### Installation

1. **Clone the repository** (if not already done):
   ```bash
   git clone <repository-url>
   cd drache-labs
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser** and navigate to:
   ```
   http://localhost:5173
   ```

### Build for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## 🎨 Customization

### Colors

The project uses a custom color palette defined in `tailwind.config.js`:

- **Matrix Colors**: Green tones for the futuristic theme
- **Clandestine Colors**: Blue tones for branding
- **Custom Gradients**: Multi-color gradients for visual appeal

### Animations

Custom animations are defined in the Tailwind config:

- `glow`: Pulsing glow effect
- `float`: Floating animation
- `pulse-slow`: Slow pulsing effect

### Fonts

- **Inter**: Main body text and UI elements
- **JetBrains Mono**: Terminal-style text and code elements

## 📱 Responsive Design

The website is fully responsive with breakpoints:

- **Mobile**: `< 768px`
- **Tablet**: `768px - 1024px`
- **Desktop**: `> 1024px`

## 🔧 Development

### Adding New Components

1. Create a new component file in `src/components/`
2. Import and use it in `App.jsx`
3. Add any necessary styles to `index.css`

### Modifying Styles

- **Global styles**: Edit `src/index.css`
- **Component styles**: Use Tailwind classes in component JSX
- **Custom CSS**: Add to the appropriate layer in `index.css`

### State Management

The project uses React hooks for state management:

- `useState` for local component state
- `useEffect` for side effects and lifecycle management

## 🌟 Key Features Implemented

1. **Header Navigation**: Fixed header with smooth scrolling effects
2. **Hero Section**: Animated coordinates display and main messaging
3. **System Protocol**: Feature showcase with interactive elements
4. **Features Grid**: Three main feature cards with hover effects
5. **Integrations**: Filterable technology stack display
6. **Footer**: Comprehensive footer with risk disclaimer
7. **Loading Screen**: Matrix-style loading animation
8. **Responsive Design**: Mobile-first responsive layout
9. **Animations**: Smooth transitions and hover effects
10. **Matrix Theme**: Futuristic, dark design aesthetic

## 📄 License

This project is a clone/replica for educational purposes. The original design and content belong to Clandestine Labs.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 🐛 Troubleshooting

### Common Issues

1. **Dependencies not installed**: Run `npm install`
2. **Port already in use**: Change the port in `vite.config.js`
3. **Build errors**: Check for syntax errors in components
4. **Styles not loading**: Ensure Tailwind is properly configured

### Performance Tips

- Use React.memo for expensive components
- Optimize images and assets
- Minimize bundle size with code splitting
- Use lazy loading for non-critical components

## 📞 Support

For issues or questions:

1. Check the troubleshooting section
2. Review the component structure
3. Ensure all dependencies are installed
4. Check browser console for errors

---

**Note**: This is a complete replica of the Clandestine Labs website. All functionality, UI elements, and design have been faithfully reproduced using React and Tailwind CSS.
