# Pamplet - Beautiful Envelope Website

A stunning single-page website built with Angular 17 featuring an interactive envelope design with sky blue and white color scheme.

## Features

- 🎨 **Modern Design**: Beautiful envelope-style interface with smooth animations
- 📱 **Responsive**: Fully responsive design that works on all devices
- ⚡ **Interactive**: Click to open/close the envelope with smooth transitions
- 🎯 **Single Page**: Clean, focused single-page application
- 🌈 **Sky Blue Theme**: Easy on the eyes with sky blue and white color combination
- 🔧 **Angular 17**: Built with the latest Angular standalone components

## Technologies Used

- **Angular 17** - Latest version with standalone components
- **TypeScript** - Type-safe development
- **CSS3** - Modern styling with CSS Grid, Flexbox, and animations
- **HTML5** - Semantic markup

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. **Clone or download the project files**

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:4200` to view the application

### Build for Production

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

## Project Structure

```
src/
├── app/
│   ├── envelope/
│   │   └── envelope.component.ts    # Main envelope component
│   ├── app.component.ts             # Root component
│   ├── app.config.ts               # App configuration
│   └── app.routes.ts               # Routing configuration
├── styles.css                      # Global styles
├── index.html                      # Main HTML file
└── main.ts                         # Application entry point
```

## Features Explained

### Envelope Design
- **3D Envelope**: Realistic envelope with front and back views
- **Interactive Flaps**: Click to open/close the envelope
- **Address Section**: Displays sender and recipient information
- **Smooth Animations**: CSS transitions and transforms for realistic movement

### Color Scheme
- **Primary**: Sky Blue (#87CEEB)
- **Secondary**: Light Sky Blue (#B0E0E6)
- **Background**: Gradient from sky blue to white
- **Text**: Dark blue-gray for readability

### Responsive Design
- **Desktop**: Full envelope experience with all features
- **Tablet**: Optimized layout for medium screens
- **Mobile**: Simplified design for small screens

## Customization

### Colors
You can customize the color scheme by modifying the CSS custom properties in `src/styles.css`:

```css
:root {
  --sky-blue-primary: #87CEEB;
  --sky-blue-light: #B0E0E6;
  --sky-blue-lighter: #E0F6FF;
  --sky-blue-dark: #4682B4;
  /* ... other colors */
}
```

### Content
Update the envelope content by modifying the template in `src/app/envelope/envelope.component.ts`:

- Change the logo and tagline
- Update feature cards
- Modify sender/recipient information
- Customize button text and actions

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the [MIT License](LICENSE).

## Contributing

Feel free to submit issues and enhancement requests!

---

Made with ❤️ using Angular 17

