# Professional Portfolio Website

A modern, responsive portfolio website built with HTML, CSS, and JavaScript. This portfolio features a clean design, smooth animations, and is fully customizable to showcase your professional experience, skills, and projects.

## 🚀 Features

- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Modern UI/UX**: Clean, professional design with smooth animations
- **Interactive Elements**: Hover effects, smooth scrolling, and dynamic navigation
- **Contact Form**: Functional contact form with validation
- **Mobile Navigation**: Hamburger menu for mobile devices
- **Loading Animation**: Professional preloader animation
- **SEO Optimized**: Semantic HTML structure for better search engine visibility

## 📁 Project Structure

```
portfolio/
├── index.html          # Main HTML file
├── styles.css          # CSS styles and responsive design
├── script.js           # JavaScript functionality
└── README.md           # Project documentation
```

## 🛠️ Setup Instructions

1. **Clone or Download**: Download the project files to your local machine
2. **Open in Browser**: Simply open `index.html` in your web browser
3. **Customize Content**: Edit the HTML file to add your personal information
4. **Deploy**: Upload the files to your web hosting service

## 🎨 Customization Guide

### Personal Information

Edit the following sections in `index.html`:

#### Hero Section
```html
<h1 class="hero-title">Hi, I'm <span class="highlight">Your Name</span></h1>
<p class="hero-subtitle">Full Stack Developer & Designer</p>
```

#### About Section
Update the about text and statistics:
```html
<div class="stat">
    <h3>3+</h3>
    <p>Years Experience</p>
</div>
```

#### Experience Section
Replace the timeline items with your work experience:
```html
<div class="timeline-item">
    <div class="timeline-content">
        <h3>Your Job Title</h3>
        <h4>Company Name</h4>
        <p class="timeline-date">2022 - Present</p>
        <ul>
            <li>Your responsibility 1</li>
            <li>Your responsibility 2</li>
        </ul>
    </div>
</div>
```

#### Skills Section
Update the skills in each category:
```html
<div class="skill-category">
    <h3>Frontend</h3>
    <div class="skill-items">
        <div class="skill-item">Your Skill 1</div>
        <div class="skill-item">Your Skill 2</div>
    </div>
</div>
```

#### Projects Section
Replace with your actual projects:
```html
<div class="project-card">
    <div class="project-content">
        <h3>Your Project Name</h3>
        <p>Project description</p>
        <div class="project-tech">
            <span>Technology 1</span>
            <span>Technology 2</span>
        </div>
        <div class="project-links">
            <a href="your-demo-link" class="project-link">Live Demo</a>
            <a href="your-github-link" class="project-link">Code</a>
        </div>
    </div>
</div>
```

#### Contact Section
Update your contact information:
```html
<div class="contact-item">
    <i class="fas fa-envelope"></i>
    <span>your.email@example.com</span>
</div>
```

### Styling Customization

#### Colors
The main color scheme can be modified in `styles.css`:

```css
/* Primary color */
--primary-color: #2563eb;

/* Secondary color */
--secondary-color: #fbbf24;

/* Background gradients */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

#### Fonts
Change the font family in `styles.css`:
```css
body {
    font-family: 'Your Font', sans-serif;
}
```

### Adding Your Profile Picture

1. Replace the placeholder in the hero section:
```html
<div class="hero-image">
    <img src="path/to/your/photo.jpg" alt="Your Name" class="profile-image">
</div>
```

2. Add CSS for the profile image:
```css
.profile-image {
    width: 300px;
    height: 300px;
    border-radius: 50%;
    object-fit: cover;
    border: 3px solid rgba(255, 255, 255, 0.2);
}
```

## 📱 Responsive Design

The portfolio is fully responsive and includes:

- **Desktop**: Full layout with side-by-side sections
- **Tablet**: Adjusted grid layouts and spacing
- **Mobile**: Single-column layout with hamburger navigation

## 🔧 Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 🚀 Deployment Options

### GitHub Pages
1. Create a new repository on GitHub
2. Upload your portfolio files
3. Go to Settings > Pages
4. Select source branch and save

### Netlify
1. Drag and drop your portfolio folder to Netlify
2. Your site will be live instantly
3. Customize your domain if needed

### Vercel
1. Connect your GitHub repository to Vercel
2. Deploy automatically on every push
3. Get a custom domain

## 📧 Contact Form Setup

The contact form is currently set up for demonstration. To make it functional:

1. **EmailJS**: Add EmailJS for email functionality
2. **Formspree**: Use Formspree for form handling
3. **Netlify Forms**: If using Netlify, forms work out of the box

Example with EmailJS:
```javascript
// Add EmailJS script to HTML
<script src="https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/email.min.js"></script>

// Initialize EmailJS
emailjs.init("YOUR_USER_ID");

// Send email
emailjs.send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", {
    name: name,
    email: email,
    subject: subject,
    message: message
});
```

## 🎯 SEO Optimization

The portfolio includes:

- Semantic HTML structure
- Meta tags for social sharing
- Proper heading hierarchy
- Alt text for images
- Fast loading times

## 🔄 Updates and Maintenance

- Keep your projects section updated
- Regularly update your skills and experience
- Monitor and respond to contact form submissions
- Test on different devices and browsers

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Feel free to fork this project and customize it for your needs. If you have suggestions for improvements, please open an issue or submit a pull request.

## 📞 Support

If you need help customizing your portfolio or have questions, feel free to reach out!

---

**Happy coding! 🎉**

