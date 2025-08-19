# Trive - Tech Startup Portfolio

A modern, responsive, and interactive portfolio website for Trive, a tech startup. Built with HTML5, CSS3, and JavaScript, featuring smooth animations with GSAP, 3D models with Spline, and smooth scrolling with Locomotive Scroll.

## Features

- 🚀 Modern and responsive design
- ✨ Smooth animations and transitions
- 🎨 Interactive 3D models with Spline
- 📱 Mobile-friendly layout
- 📝 Contact form with validation
- ⚡ Optimized performance

## Technologies Used

- HTML5
- CSS3 (with CSS Variables for theming)
- JavaScript (ES6+)
- [GSAP](https://greensock.com/gsap/) - For animations
- [Locomotive Scroll](https://github.com/locomotivemtl/locomotive-scroll) - For smooth scrolling
- [Spline](https://spline.design/) - For 3D models
- [Phosphor Icons](https://phosphoricons.com/) - For icons

## Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- A code editor (VS Code, Sublime Text, etc.)

### Installation

1. Clone the repository or download the source code
   ```bash
   git clone https://github.com/your-username/trive-portfolio.git
   cd trive-portfolio
   ```

2. Open the project in your code editor

3. Launch the website by opening `index.html` in your web browser
   - You can use a local server like Live Server in VS Code for better development experience

## Customization

### Changing Content

1. **Profile Information**
   - Update the profile image by replacing `profile.jpg` in the root directory
   - Modify the about text in `index.html`

2. **Projects**
   - Update project images in the root directory (`project-1.png` to `project-6.png`)
   - Edit the projects array in `js/main.js` to update project details

3. **Skills**
   - Update the skills array in `js/main.js` to add or remove skills
   - Use any Phosphor Icons for skill icons

4. **Contact Information**
   - Update social media links in `index.html`
   - Configure the form submission in `js/main.js` (currently logs to console)

### Styling

- Update colors in the `:root` variables in `css/style.css`
- Modify animations in `js/main.js`
- Adjust responsive breakpoints in the media queries

### 3D Models

To update the 3D models:

1. Create your models in [Spline](https://spline.design/)
2. Publish and get the embed code
3. Replace the iframe sources in `index.html`

## Browser Support

The website is built to work on all modern browsers including:

- Google Chrome (latest)
- Mozilla Firefox (latest)
- Safari (latest)
- Microsoft Edge (latest)

## Performance

- Optimized images
- Lazy loading for images and iframes
- Minified CSS and JavaScript in production
- Efficient animations with GSAP

## License

This project is open source and available under the [MIT License](LICENSE).

## Acknowledgments

- [GSAP](https://greensock.com/gsap/) for amazing animations
- [Spline](https://spline.design/) for 3D modeling
- [Phosphor Icons](https://phosphoricons.com/) for beautiful icons
- [Locomotive Scroll](https://github.com/locomotivemtl/locomotive-scroll) for smooth scrolling

---

Built with ❤️ by Trive Tech Startup
