# 🚀 Quick Start Guide

Get your portfolio up and running in 5 minutes!

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Git (optional)

## ⚡ Quick Setup

### 1. Install Dependencies

```bash
# Navigate to project folder
cd portfolio-react

# Install dependencies
npm install

# Or use the provided script
# Double-click install.bat (Windows)
```

### 2. Start Development Server

```bash
# Start the dev server
npm run dev

# Or use the provided script
# Double-click dev.bat (Windows)
```

### 3. Open in Browser

Navigate to `http://localhost:5173`

## 🎯 Essential Customizations

### Update Your Information (5 minutes)

1. **Personal Details**: Edit `src/data/personal.js`

   - Name, email, phone, location
   - About section content
   - Skills and experience levels
   - Social media links

2. **Projects**: Edit `src/data/projects.js`
   - Add your actual projects
   - Update images, descriptions, and links
   - Add GitHub repositories

### Replace Placeholder Content (10 minutes)

1. **Profile Image**: Replace the Google Photos link in Hero and About sections
2. **Resume**: Add your actual resume PDF to `public/resume.pdf`
3. **Project Images**: Update project images with your actual screenshots
4. **Favicon**: Replace `public/vite.svg` with your favicon

### Customize Colors (Optional)

Edit `tailwind.config.js` to match your brand colors:

```javascript
colors: {
  primary: "#your-color",
  "primary-hover": "#your-hover-color",
}
```

## 🚀 Deploy in 2 Minutes

### Option 1: Vercel (Recommended)

1. Push code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Import your repository
4. Deploy automatically!

### Option 2: Netlify

1. Run `npm run build`
2. Drag `dist` folder to [netlify.com/drop](https://netlify.com/drop)
3. Done!

## 🔧 Common Issues & Solutions

### Dependencies Won't Install?

```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Build Fails?

```bash
# Check for errors
npm run build

# Common fixes:
# - Ensure all imports are correct
# - Check for TypeScript errors
# - Verify image paths
```

### Images Not Loading?

- Ensure images are in `public/` folder or properly imported
- Check image URLs are accessible
- Use relative paths for local images

## 📱 Test Your Portfolio

### Desktop Testing

- ✅ All sections load properly
- ✅ Navigation works smoothly
- ✅ Dark/light mode toggle
- ✅ Contact form validation
- ✅ All links work

### Mobile Testing

- ✅ Responsive design
- ✅ Mobile menu works
- ✅ Touch interactions
- ✅ Performance on mobile

### Cross-Browser Testing

- ✅ Chrome
- ✅ Firefox
- ✅ Safari
- ✅ Edge

## 🎨 Quick Customizations

### Change Primary Color

```css
/* In tailwind.config.js */
primary: "#your-hex-color";
```

### Update Font

```css
/* In src/index.css */
@import url("https://fonts.googleapis.com/css2?family=YourFont");

/* In tailwind.config.js */
fontfamily: {
  display: [ "YourFont", "sans-serif"];
}
```

### Add New Section

1. Create component in `src/components/sections/`
2. Import and add to `src/App.jsx`
3. Add navigation link in `src/components/layout/Navbar.jsx`

## 📞 Need Help?

- 📖 Check `README.md` for detailed documentation
- 🎯 See `FEATURES.md` for all available features
- 🚀 Read `DEPLOYMENT.md` for deployment options
- 💬 Contact: [your-email@domain.com]

## 🎉 You're Ready!

Your portfolio is now ready to impress potential employers and clients.

**Next Steps:**

1. Customize with your content
2. Test thoroughly
3. Deploy to your preferred platform
4. Share with the world!

Good luck with your new portfolio! 🚀
