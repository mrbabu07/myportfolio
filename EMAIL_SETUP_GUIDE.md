# 📧 Email Setup Guide - Contact Form Integration

This guide will help you set up email functionality for your portfolio contact form using EmailJS.

## 🚀 Quick Setup (5 minutes)

### Step 1: Create EmailJS Account

1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Sign up for a free account (100 emails/month free)
3. Verify your email address

### Step 2: Create Email Service

1. In EmailJS dashboard, go to **Email Services**
2. Click **Add New Service**
3. Choose your email provider:
   - **Gmail** (Recommended for personal use)
   - **Outlook/Hotmail**
   - **Yahoo**
   - **Custom SMTP**
4. Follow the setup instructions for your provider
5. **Copy the Service ID** (e.g., `service_abc123`)

### Step 3: Create Email Template

1. Go to **Email Templates** in EmailJS dashboard
2. Click **Create New Template**
3. Use this template content:

**Subject:** `Portfolio Contact: {{subject}}`

**Content:**

```
New message from your portfolio!

From: {{from_name}}
Email: {{from_email}}
Sent: {{sent_at}}

Message:
{{message}}

---
Reply directly to this email to respond to {{from_name}}.
```

4. **Copy the Template ID** (e.g., `template_xyz789`)

### Step 4: Get Public Key

1. Go to **Account** → **General**
2. Find your **Public Key** (e.g., `user_abc123xyz`)
3. Copy this key

### Step 5: Update Environment Variables

1. Open `portfolio-react/.env`
2. Replace the placeholder values:

```env
# EmailJS Configuration
VITE_EMAILJS_SERVICE_ID=service_abc123
VITE_EMAILJS_TEMPLATE_ID=template_xyz789
VITE_EMAILJS_PUBLIC_KEY=user_abc123xyz

# Your email address
VITE_CONTACT_EMAIL=mdjahedulislamjaved@gmail.com
```

### Step 6: Test the Form

1. Run your portfolio: `npm run dev`
2. Go to the Contact section
3. Fill out and submit the form
4. Check your email inbox!

## 📋 Template Variables

Your EmailJS template can use these variables:

- `{{from_name}}` - Sender's name
- `{{from_email}}` - Sender's email
- `{{message}}` - Message content
- `{{to_email}}` - Your email (mdjahedulislamjaved@gmail.com)
- `{{reply_to}}` - Reply-to address (sender's email)
- `{{sent_at}}` - Timestamp
- `{{subject}}` - Auto-generated subject line

## 🎨 Advanced Template Example

**Subject:** `🚀 Portfolio Contact: Message from {{from_name}}`

**HTML Content:**

```html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body {
        font-family: Arial, sans-serif;
        line-height: 1.6;
        color: #333;
      }
      .header {
        background: linear-gradient(135deg, #06b6d4, #a855f7);
        color: white;
        padding: 20px;
        text-align: center;
      }
      .content {
        padding: 20px;
      }
      .footer {
        background: #f8f9fa;
        padding: 15px;
        text-align: center;
        font-size: 12px;
        color: #666;
      }
      .highlight {
        background: #e0f2fe;
        padding: 15px;
        border-left: 4px solid #06b6d4;
        margin: 15px 0;
      }
    </style>
  </head>
  <body>
    <div class="header">
      <h2>📧 New Portfolio Message</h2>
      <p>Someone reached out through your portfolio!</p>
    </div>

    <div class="content">
      <h3>Contact Details:</h3>
      <p><strong>Name:</strong> {{from_name}}</p>
      <p><strong>Email:</strong> {{from_email}}</p>
      <p><strong>Sent:</strong> {{sent_at}}</p>

      <div class="highlight">
        <h3>Message:</h3>
        <p>{{message}}</p>
      </div>

      <p><em>Reply directly to this email to respond to {{from_name}}.</em></p>
    </div>

    <div class="footer">
      <p>This message was sent through your portfolio contact form.</p>
      <p>© 2024 Md. Jahedul Islam - Full Stack Developer</p>
    </div>
  </body>
</html>
```

## 🔧 Troubleshooting

### Form Not Sending

1. **Check Console Errors**: Open browser dev tools
2. **Verify Environment Variables**: Ensure all IDs are correct
3. **Check EmailJS Dashboard**: Look for failed attempts
4. **Test EmailJS Service**: Send a test email from dashboard

### Common Issues

**"Service not found" Error:**

- Double-check your Service ID in `.env`
- Ensure the service is active in EmailJS dashboard

**"Template not found" Error:**

- Verify Template ID in `.env`
- Make sure template is published in EmailJS

**"Invalid public key" Error:**

- Check Public Key in `.env`
- Ensure it matches your EmailJS account

**Emails Going to Spam:**

- Add your domain to EmailJS allowed origins
- Use a professional email template
- Ask recipients to whitelist your email

### Rate Limits

- **Free Plan**: 100 emails/month
- **Paid Plans**: Start at $15/month for 1000 emails
- **Rate Limiting**: Max 50 emails/hour

## 🛡️ Security Best Practices

### Environment Variables

- Never commit `.env` file to version control
- Use different keys for development/production
- Rotate keys periodically

### Spam Protection

- Add client-side validation (already implemented)
- Consider adding CAPTCHA for high-traffic sites
- Monitor EmailJS dashboard for abuse

### Email Content

- Sanitize user input (handled by EmailJS)
- Use templates to prevent injection
- Include sender's email for replies

## 📊 Analytics & Monitoring

### EmailJS Dashboard

- Monitor email delivery rates
- Track failed attempts
- View usage statistics

### Custom Analytics

```javascript
// Track form submissions
const handleSubmit = async (e) => {
  // ... existing code

  // Track with Google Analytics (optional)
  if (typeof gtag !== "undefined") {
    gtag("event", "form_submit", {
      event_category: "contact",
      event_label: "portfolio_contact_form",
    });
  }
};
```

## 🚀 Production Deployment

### Environment Variables

Most hosting platforms support environment variables:

**Vercel:**

1. Go to Project Settings → Environment Variables
2. Add your EmailJS variables
3. Redeploy your site

**Netlify:**

1. Site Settings → Environment Variables
2. Add your variables
3. Trigger a new deploy

**GitHub Pages:**

- Use GitHub Secrets for environment variables
- Configure in your build workflow

### Domain Configuration

1. Add your domain to EmailJS allowed origins
2. Update CORS settings if needed
3. Test from production URL

## 💡 Alternative Solutions

If EmailJS doesn't work for you, consider:

1. **Formspree** - Similar service with different pricing
2. **Netlify Forms** - Built-in form handling (Netlify only)
3. **Custom Backend** - Node.js/Express with Nodemailer
4. **Serverless Functions** - Vercel/Netlify functions

## 📞 Support

If you need help:

1. Check EmailJS documentation: [https://www.emailjs.com/docs/](https://www.emailjs.com/docs/)
2. Contact EmailJS support
3. Check the browser console for error messages

Your contact form is now ready to receive messages directly to **mdjahedulislamjaved@gmail.com**! 🎉
