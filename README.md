# Shopify Developer Portfolio Website

A modern, responsive portfolio website for Shopify developers built with HTML, CSS, and JavaScript.

## Features

✨ **Responsive Design** - Looks great on all devices (desktop, tablet, mobile)
✨ **Interactive Navigation** - Smooth scrolling and active link highlighting
✨ **Hero Section** - Eye-catching hero with call-to-action buttons
✨ **About Section** - Showcase your skills and achievements with statistics
✨ **Services Section** - Display your Shopify development services
✨ **Projects Portfolio** - Showcase your best work with project cards
✨ **Contact Form** - Working contact form with validation and feedback
✨ **Modern Animations** - Smooth transitions, hover effects, and scroll animations
✨ **Mobile Menu** - Animated hamburger menu for mobile devices
✨ **Scroll-to-Top Button** - Appears when scrolling down for easy navigation
✨ **Professional Styling** - Modern gradient color scheme and clean typography

## File Structure

```
portfolio/
├── index.html       # Main HTML file with page structure
├── styles.css       # All styling and responsive design
├── script.js        # JavaScript for interactivity
└── README.md        # This file
```

## Getting Started

1. **Extract Files** - Make sure all three files (index.html, styles.css, script.js) are in the same directory

2. **Open in Browser** - Simply open `index.html` in your web browser:
   - Right-click on index.html → Open with → Your preferred browser
   - Or drag and drop the file into your browser window

3. **No Server Required** - This is a static website, no server setup needed for viewing

## Customization Guide

### Update Personal Information

Edit `index.html` to personalize:

- **Name & Title** (Line 60): Change the hero title text
- **Contact Info** (Lines 188-203): Update email, phone, and location
- **Social Links** (Lines 67-73): Update social media URLs
- **Footer** (Line 255): Update year and copyright info

### Modify Colors

Edit `styles.css` CSS variables (Lines 6-12):

```css
:root {
    --primary-color: #667eea;      /* Main brand color */
    --secondary-color: #764ba2;    /* Secondary accent */
    --accent-color: #f5576c;       /* Highlight color */
    --text-color: #333;            /* Text color */
    --light-bg: #f8f9fa;           /* Light background */
}
```

### Update Projects

In `index.html`, edit the projects section (Lines 150-180):
- Change project titles
- Update descriptions
- Modify tags
- Add or remove project cards

### Customize Services

Edit the services section (Lines 127-149) to list your specific services

### Add Your Contact Form Handler

Currently, the form validates and shows a success message. To actually send emails:

1. Use a service like Formspree, Netlify Forms, or EmailJS
2. Update the form submission handler in `script.js` (Lines 56-75)

Example with Formspree:
```html
<form action="https://formspree.io/f/YOUR_ID" method="POST">
```

## Advanced Features

### Mobile Responsive
- Automatically adapts to mobile, tablet, and desktop
- Hamburger menu for mobile navigation
- Touch-friendly buttons and links

### Animations
- Smooth scroll behavior
- Fade-in animations on scroll
- Hover effects on interactive elements
- Floating animations on hero elements

### Performance
- Lightweight CSS and JavaScript
- Uses Font Awesome for icons (CDN)
- Minimal dependencies

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Icon Credits

Icons provided by [Font Awesome](https://fontawesome.com/) via CDN

## Deployment Options

### Option 1: GitHub Pages (Free)
1. Create a GitHub repository
2. Push your files to the repository
3. Enable GitHub Pages in settings
4. Your site will be live at `username.github.io/portfolio`

### Option 2: Netlify (Free)
1. Drag and drop your folder into Netlify
2. Your site goes live instantly
3. Get custom domain options

### Option 3: Vercel (Free)
1. Connect your GitHub repo to Vercel
2. Auto-deploys on each push
3. Automatic SSL certificates

### Option 4: Traditional Hosting
1. Upload files to your web hosting
2. Access via your domain

## Tips for Success

1. **High-Quality Content**
   - Use professional photos and descriptions
   - Highlight your best 4-5 projects
   - Keep descriptions concise and impactful

2. **SEO Optimization**
   - Update meta tags in `<head>`
   - Add meaningful content
   - Use descriptive alt text for images

3. **Performance**
   - Optimize images before adding
   - Minimize CSS/JS if adding more
   - Test on slow connections

4. **Mobile Testing**
   - Test on real mobile devices
   - Check touch interactions
   - Verify form works on mobile

## Customization Examples

### Change Hero Background
Edit `styles.css` line 200:
```css
.hero {
    background: linear-gradient(135deg, rgba(102, 126, 234, 0.1), rgba(118, 75, 162, 0.1));
}
```

### Add More Skills
In `index.html`, duplicate a `.skill-item` div (Lines 91-97)

### Change Font
Edit `styles.css` line 20:
```css
body {
    font-family: 'Your Font Name', sans-serif;
}
```

## Troubleshooting

**Menu not working on mobile?**
- Check that JavaScript is enabled in your browser
- Verify script.js is in the same directory

**Styles not loading?**
- Ensure styles.css is in the same directory
- Check browser console for errors

**Icons not showing?**
- Check internet connection (Font Awesome uses CDN)
- Verify Font Awesome CDN link in index.html

## License

Feel free to use and modify this portfolio template as needed.

## Support

For questions or issues:
1. Check the code comments for explanations
2. Review CSS variables for easy customization
3. Test in different browsers and devices

---

Happy building! 🚀
