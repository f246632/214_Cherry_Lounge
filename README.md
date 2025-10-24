# 🍒 Cherry Lounge - Website

A beautiful, modern, and fully responsive website for Cherry Lounge, a stylish bar & lounge in Berlin-Reinickendorf.

## 📍 Location

**Cherry Lounge**
Waidmannsluster Damm 175
13469 Berlin, Deutschland

## 🌟 Features

### Design & User Experience
- ✨ Modern, elegant design with cherry and gold color scheme
- 📱 Fully responsive (mobile, tablet, desktop, 4K displays)
- 🎨 Smooth animations and transitions
- ♿ WCAG 2.1 AA accessibility compliant
- ⚡ Optimized for performance and fast loading

### Sections
1. **Hero Section** - Stunning full-screen introduction with business info
2. **About Section** - Story, atmosphere, and unique features
3. **Menu Section** - Complete drink menu with prices
4. **Gallery Section** - Beautiful image gallery with lightbox
5. **Location Section** - Interactive map and opening hours
6. **Contact Section** - Contact information and inquiry form
7. **Footer** - Quick links and additional information

### Technical Features
- 🎯 SEO optimized with semantic HTML5
- 📊 Schema.org structured data for better search visibility
- 🖼️ Lazy loading images for performance
- 📸 Interactive image gallery with keyboard navigation
- 🎨 CSS Grid and Flexbox for modern layouts
- 🌐 Progressive enhancement approach
- 🔒 Privacy-focused (no external trackers)

## 🚀 Quick Start

### Local Development

1. **Clone or download the repository**
   ```bash
   cd "/Users/m./berlinwebsites/214_Cherry Lounge"
   ```

2. **Open in browser**
   - Simply open `index.html` in your web browser
   - Or use a local server:
   ```bash
   # Python 3
   python3 -m http.server 8000

   # Node.js
   npx serve

   # PHP
   php -S localhost:8000
   ```

3. **View the website**
   - Navigate to `http://localhost:8000`

### File Structure

```
214_Cherry Lounge/
├── index.html              # Main HTML file
├── css/
│   ├── style.css          # Main styles
│   └── responsive.css     # Responsive breakpoints
├── js/
│   ├── main.js           # Core functionality
│   └── gallery.js        # Gallery & lightbox
├── images/
│   ├── source/           # Original images
│   ├── optimized/        # Web-optimized images
│   ├── thumbnails/       # Thumbnail versions
│   └── icons/            # UI icons
├── data/
│   ├── cafe-info.json    # Business information
│   └── menu.json         # Menu data
└── README.md             # This file
```

## 🎨 Design System

### Color Palette

```css
Primary Colors:
- Cherry Red: #8B0A1A
- Cherry Dark: #5C0000
- Cherry Light: #C41E3A
- Gold: #D4AF37
- Gold Light: #F4D03F

Neutrals:
- Dark Background: #0A0A0A
- Light Background: #FFFFFF
- Gray Text: #6B6B6B
```

### Typography

- **Display Font**: Playfair Display (headings)
- **Body Font**: Inter (body text)

### Responsive Breakpoints

- Mobile: 320px - 480px
- Tablet: 481px - 768px
- Desktop: 769px - 1024px
- Large Desktop: 1025px - 1440px
- Extra Large: 1441px+

## 📊 Business Information

### Contact Details
- **Phone**: +49 176 23592631
- **Email**: info@cherry-lounge.de
- **Facebook**: [Cherry Lounge Bar Berlin](https://www.facebook.com/CherryLoungeBarBerlin/)

### Opening Hours
- Monday - Wednesday: 16:00 - 02:00
- Thursday: 16:00 - 03:00
- Friday - Saturday: 16:00 - 04:00
- Sunday: 16:00 - 02:00

### Specialties
- Premium Cocktails
- Modern Lounge Atmosphere
- Private Events
- Weekend Entertainment

## 🌐 Deployment

### GitHub Pages

1. **Initialize Git repository**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Cherry Lounge website"
   ```

2. **Create GitHub repository**
   ```bash
   # Using GitHub CLI
   gh repo create 214_Cherry_Lounge --public
   git remote add origin https://github.com/f246632/214_Cherry_Lounge.git
   git branch -M main
   git push -u origin main
   ```

3. **Enable GitHub Pages**
   - Go to repository settings
   - Navigate to "Pages" section
   - Select "main" branch as source
   - Save and wait for deployment

4. **Access your site**
   - URL: `https://f246632.github.io/214_Cherry_Lounge/`

### Custom Domain (Optional)

To use a custom domain:

1. Add a `CNAME` file with your domain
2. Configure DNS settings with your provider
3. Update GitHub Pages settings

## 🔧 Customization

### Updating Menu

Edit `data/menu.json`:
```json
{
  "categories": [
    {
      "name": "Category Name",
      "items": [
        {
          "name": "Item Name",
          "description": "Description",
          "price": "9.50"
        }
      ]
    }
  ]
}
```

### Updating Business Info

Edit `data/cafe-info.json`:
```json
{
  "name": "Cherry Lounge",
  "contact": {
    "phone": "+49 176 23592631",
    "email": "info@cherry-lounge.de"
  }
}
```

### Adding Images

1. Add images to `images/source/`
2. Update image paths in `index.html`
3. Optimize images for web (recommended tools: TinyPNG, ImageOptim)

## ♿ Accessibility

This website follows WCAG 2.1 AA guidelines:
- ✅ Semantic HTML structure
- ✅ Keyboard navigation support
- ✅ ARIA labels and roles
- ✅ Sufficient color contrast
- ✅ Focus indicators
- ✅ Screen reader friendly
- ✅ Alt text for all images

## 🚀 Performance

### Optimization Features
- Lazy loading images
- Minified CSS (production)
- Optimized JavaScript
- No external dependencies (except fonts)
- Compressed images
- Modern CSS (Grid, Flexbox)

### Testing
- Lighthouse Score: Aim for 90+ in all categories
- Mobile-friendly test: [Google Mobile-Friendly Test](https://search.google.com/test/mobile-friendly)
- PageSpeed Insights: [Test Performance](https://pagespeed.web.dev/)

## 🐛 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 📝 SEO

### Implemented Features
- Meta tags (description, keywords, author)
- Open Graph tags (Facebook, social sharing)
- Twitter Card tags
- Schema.org structured data (BarOrPub)
- Semantic HTML5
- Sitemap ready
- Robots.txt ready

### Recommendations
1. Submit sitemap to Google Search Console
2. Set up Google My Business
3. Add local business schema
4. Regular content updates
5. Monitor analytics

## 📱 Social Media

- **Facebook**: [Cherry Lounge Bar Berlin](https://www.facebook.com/CherryLoungeBarBerlin/)
- **Google Maps**: [View Location](https://www.google.com/maps/search/?api=1&query=Cherry%20Lounge&query_place_id=ChIJJao_TjBVqEcR0IR01mAWim8)

## 📄 License

This website is created for Cherry Lounge Berlin. All rights reserved.

## 🙏 Credits

- **Design & Development**: Created with modern web technologies
- **Images**: Cherry Lounge (Google Maps)
- **Fonts**: Google Fonts (Playfair Display, Inter)
- **Icons**: Inline SVG icons

## 📞 Support

For website support or inquiries:
- **Email**: info@cherry-lounge.de
- **Phone**: +49 176 23592631

---

**Last Updated**: 2024-10-24
**Version**: 1.0.0
**Status**: Production Ready ✅