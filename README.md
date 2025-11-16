# Professional Portfolio Website

A modern, responsive portfolio website built with HTML, CSS, and JavaScript. This portfolio showcases your professional profile, including experience, education, projects, certifications, research papers, talks, videos, blogs, and more.

## Features

- **Fully Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
- **Professional Styling** - Clean, corporate aesthetic with modern UI elements
- **Smooth Navigation** - Sticky navigation bar with smooth scrolling
- **Interactive Elements** - Scroll animations, hover effects, and dynamic content
- **Mobile Menu** - Hamburger menu for mobile devices
- **Contact Form** - Functional contact form with validation
- **Multiple Sections**:
  - Hero/Header with profile picture
  - About Me
  - Skills (with progress bars)
  - Past Experience (timeline view)
  - Education
  - Projects
  - Certifications & Achievements
  - Research Papers
  - My Talks
  - Videos
  - My Blogs
  - Hobbies
  - Let's Connect (with Topmate and LinkedIn links)

## Setup Instructions

1. **Clone or download** this repository to your local machine

2. **Add your profile picture**:
   - Place your profile image in the root directory
   - Name it `profile.jpg` (or update the image path in `index.html`)
   - Recommended size: 200x200 pixels or larger (square aspect ratio)

3. **Customize the content**:
   - Open `index.html` in a text editor
   - Replace all placeholder text with your actual information:
     - Update name, title, and tagline in the hero section
     - Add your bio in the About section
     - Update skills, experience, education details
     - Add your projects, certifications, research papers, etc.
     - Update social media links (Topmate and LinkedIn) in the Connect section
     - Replace placeholder links with your actual URLs

4. **Open the website**:
   - Simply open `index.html` in your web browser
   - Or use a local server (recommended):
     ```bash
     # Using Python 3
     python -m http.server 8000
     
     # Using Node.js (if you have http-server installed)
     npx http-server
     ```
   - Then navigate to `http://localhost:8000` in your browser

## File Structure

```
portfolio/
│
├── index.html          # Main HTML file with all sections
├── styles.css          # All styling and responsive design
├── script.js           # JavaScript for interactivity
├── profile.jpg         # Your profile picture (add this)
└── README.md           # This file
```

## Customization Guide

### Colors
The color scheme can be customized in `styles.css` by modifying the CSS variables at the top:
```css
:root {
    --primary-color: #2563eb;
    --primary-dark: #1e40af;
    --secondary-color: #64748b;
    /* ... */
}
```

### Fonts
The website uses the Inter font from Google Fonts. You can change this in the `<head>` section of `index.html`.

### Adding Images
- **Profile Picture**: Add `profile.jpg` in the root directory
- **Project Images**: Replace the placeholder divs with actual `<img>` tags
- **Video Thumbnails**: Replace placeholder divs with actual thumbnail images

### Contact Form Email Setup
The contact form is configured to send emails using EmailJS. To set it up:

1. **Follow the setup guide**: See `EMAILJS_SETUP.md` for detailed instructions
2. **Quick setup steps**:
   - Create a free account at [EmailJS.com](https://www.emailjs.com/)
   - Add your email service (Gmail, Outlook, etc.)
   - Create an email template
   - Get your Public Key, Service ID, and Template ID
   - Update `script.js` with your credentials (replace `YOUR_PUBLIC_KEY`, `YOUR_SERVICE_ID`, and `YOUR_TEMPLATE_ID`)

**Note**: The form will not work until you complete the EmailJS setup. See `EMAILJS_SETUP.md` for complete instructions.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available for personal and commercial use.

## Notes

- All placeholder content should be replaced with your actual information
- Update all links (projects, certifications, research papers, etc.) with your real URLs
- The profile picture path is set to `profile.jpg` - make sure to add your image file
- Social media links in the Connect section need to be updated with your actual profiles

## Future Enhancements

Potential improvements you could add:
- Dark mode toggle
- Multi-language support
- Blog post detail pages
- Project detail modals
- Integration with external APIs (GitHub, Medium, etc.)
- Analytics tracking
- SEO optimization

