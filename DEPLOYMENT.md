# Deployment Guide

This guide will help you deploy your React portfolio to various hosting platforms.

## 🚀 Quick Deployment Options

### 1. Vercel (Recommended)

1. Push your code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Import your GitHub repository
4. Vercel will automatically detect it's a Vite project
5. Deploy with one click!

### 2. Netlify

1. Build the project: `npm run build`
2. Drag and drop the `dist` folder to [netlify.com/drop](https://netlify.com/drop)
3. Or connect your GitHub repository for automatic deployments

### 3. GitHub Pages

1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to package.json scripts:
   ```json
   "homepage": "https://yourusername.github.io/portfolio-react",
   "predeploy": "npm run build",
   "deploy": "gh-pages -d dist"
   ```
3. Run: `npm run deploy`

### 4. Firebase Hosting

1. Install Firebase CLI: `npm install -g firebase-tools`
2. Login: `firebase login`
3. Initialize: `firebase init hosting`
4. Build: `npm run build`
5. Deploy: `firebase deploy`

## 📝 Pre-Deployment Checklist

- [ ] Update personal information in `src/data/personal.js`
- [ ] Add your actual project images and links in `src/data/projects.js`
- [ ] Replace placeholder resume link with actual resume
- [ ] Update social media links
- [ ] Test all functionality locally
- [ ] Optimize images for web
- [ ] Update meta tags in `index.html`

## 🔧 Environment Variables

If you need environment variables:

1. Create `.env` file in root:

   ```
   VITE_API_URL=your_api_url
   VITE_CONTACT_EMAIL=your_email
   ```

2. Use in code:
   ```javascript
   const apiUrl = import.meta.env.VITE_API_URL;
   ```

## 📊 Performance Tips

- Images are optimized and served from CDN
- Code splitting is handled by Vite
- CSS is purged automatically by Tailwind
- Bundle size is optimized for production

## 🌐 Custom Domain

After deployment, you can add a custom domain:

1. **Vercel**: Project Settings → Domains
2. **Netlify**: Site Settings → Domain Management
3. **GitHub Pages**: Repository Settings → Pages → Custom Domain

## 📱 PWA (Optional)

To make your portfolio a Progressive Web App:

1. Install Vite PWA plugin: `npm install vite-plugin-pwa -D`
2. Configure in `vite.config.js`
3. Add manifest.json and service worker

## 🔍 SEO Optimization

- Meta tags are already included
- Semantic HTML structure
- Proper heading hierarchy
- Alt texts for images
- Structured data can be added for better SEO

## 📈 Analytics (Optional)

Add Google Analytics:

1. Get tracking ID from Google Analytics
2. Add to `index.html` or use react-ga4
3. Track page views and user interactions

## 🚨 Troubleshooting

**Build fails?**

- Check for TypeScript errors
- Ensure all imports are correct
- Verify all dependencies are installed

**Routing issues on deployment?**

- Add `_redirects` file for Netlify: `/* /index.html 200`
- Configure server for SPA routing

**Images not loading?**

- Check image paths are correct
- Ensure images are in public folder or imported properly

## 📞 Support

If you need help with deployment, feel free to reach out!
