# SLV Technologies CCTV Website - Deployment & Setup Guide

## 🚀 Deployment to AWS S3

### Prerequisites
- AWS Account
- AWS CLI installed and configured
- Node.js and npm installed

### Build the Project

```bash
# Install dependencies
npm install

# Build for production
npm run build
```

This creates a `dist` folder with static files ready for deployment.

### Deploy to S3

1. **Create an S3 Bucket**
```bash
aws s3 mb s3://your-bucket-name
```

2. **Configure bucket for static website hosting**
```bash
aws s3 website s3://your-bucket-name --index-document index.html --error-document index.html
```

3. **Set bucket policy for public access** (Create a file `bucket-policy.json`):
```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::your-bucket-name/*"
    }
  ]
}
```

Apply the policy:
```bash
aws s3api put-bucket-policy --bucket your-bucket-name --policy file://bucket-policy.json
```

4. **Upload files**
```bash
aws s3 sync dist/ s3://your-bucket-name
```

5. **Access your website**
```
http://your-bucket-name.s3-website-<region>.amazonaws.com
```

### Optional: CloudFront CDN Setup

For better performance and HTTPS:

1. Create a CloudFront distribution pointing to your S3 bucket
2. Configure SSL certificate using AWS Certificate Manager
3. Update DNS records to point to CloudFront distribution

---

## 📧 Contact Form Setup (EmailJS)

### 1. Create EmailJS Account
- Sign up at [https://www.emailjs.com/](https://www.emailjs.com/)
- Free plan allows 200 emails/month

### 2. Set up Email Service
1. Go to Email Services in your EmailJS dashboard
2. Add your email service (Gmail, Outlook, etc.)
3. Note your **Service ID**

### 3. Create Email Template
1. Go to Email Templates
2. Create new template with variables:
   - `{{from_name}}` - sender name
   - `{{from_email}}` - sender email
   - `{{phone}}` - sender phone
   - `{{message}}` - message content
3. Note your **Template ID**

### 4. Update Contact Component

Open `src/components/Contact.tsx` and add EmailJS integration:

```typescript
import emailjs from '@emailjs/browser';

// Initialize EmailJS (add in component)
useEffect(() => {
  emailjs.init("YOUR_PUBLIC_KEY"); // Replace with your public key
}, []);

// In handleSubmit function, replace console.log with:
emailjs.send(
  'YOUR_SERVICE_ID',     // Replace with your service ID
  'YOUR_TEMPLATE_ID',    // Replace with your template ID
  {
    from_name: formData.name,
    from_email: formData.email,
    phone: formData.phone,
    message: formData.message,
  }
)
.then(() => {
  toast.success("Thank you! We'll contact you shortly.");
  setFormData({ name: "", email: "", phone: "", message: "" });
})
.catch((error) => {
  console.error('EmailJS Error:', error);
  toast.error("Failed to send message. Please try again.");
});
```

### 5. Install EmailJS Package
```bash
npm install @emailjs/browser
```

---

## 📱 WhatsApp Integration

Update WhatsApp number in `src/components/Contact.tsx`:

```typescript
const whatsappNumber = "919032944067"; // Replace with your actual number (country code + number, no spaces or +)
```

The format should be: `[country_code][phone_number]`
Example: `919032944067` for +91 919032944067

---

## 🎨 Customization Guide

### Update Company Information

#### 1. Company Name & Logo
- Update in `src/components/Navbar.tsx` and `src/components/Footer.tsx`
- Replace "SLV Technologies" with your company name

#### 2. Contact Details
Update in `src/components/Contact.tsx` and `src/components/Footer.tsx`:
- Phone number
- Email address
- Physical address

#### 3. Hero Section
Edit `src/components/Hero.tsx`:
- Main headline
- Subheadline
- Statistics (years, installations, etc.)

#### 4. Services
Modify `src/components/Services.tsx`:
- Add/remove services
- Update descriptions and features

#### 5. Pricing
Update `src/components/Pricing.tsx`:
- Change package names
- Update prices
- Modify features list

#### 6. Testimonials
Edit `src/components/Testimonials.tsx`:
- Replace with real client testimonials
- Update trusted brands list

#### 7. FAQ
Customize `src/components/FAQ.tsx`:
- Add your most common questions
- Update answers based on your services

### Update Colors & Branding

All colors are defined in `src/index.css`. To change the theme:

```css
:root {
  --primary: 190 100% 50%;  /* Main cyan color - change HSL values */
  --background: 220 25% 6%;  /* Dark background */
  /* ... other colors */
}
```

### Replace Images

Generate new images or use your own:
1. Place images in `src/assets/`
2. Update imports in components
3. Recommended sizes:
   - Hero: 1920x1080px
   - Service images: 800x600px

---

## 🔧 Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 📱 Mobile Testing

The website is fully responsive. Test on:
- Mobile devices (320px - 480px)
- Tablets (481px - 768px)
- Desktops (769px+)

Use browser DevTools to test different screen sizes.

---

## 🔒 Security Notes

1. **EmailJS**: Keep your private keys secure, never commit them to Git
2. **Environment Variables**: Use `.env` files for sensitive data
3. **S3 Bucket**: Only allow public read access, not write
4. **Form Validation**: Client-side validation is in place, but server-side is recommended for production

---

## 📈 SEO Optimization

The website includes:
- ✅ Semantic HTML5 structure
- ✅ Meta tags (title, description, keywords)
- ✅ Open Graph tags for social sharing
- ✅ Fast loading times
- ✅ Mobile-responsive design
- ✅ Accessible navigation

### Additional SEO Steps:
1. Submit sitemap to Google Search Console
2. Set up Google Analytics
3. Add structured data (JSON-LD) for rich snippets
4. Optimize images (WebP format)
5. Set up robots.txt (already included)

---

## 🐛 Troubleshooting

### Build fails
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Images not loading
- Ensure images are in `src/assets/`
- Check import paths in components
- Verify image files exist after build in `dist/assets/`

### Contact form not working
- Check EmailJS configuration
- Verify Service ID and Template ID
- Check browser console for errors
- Ensure EmailJS package is installed

### WhatsApp link not working
- Verify phone number format (no spaces, no +)
- Test URL format: `https://wa.me/919032944067?text=Hello`

---

## 📞 Support

For technical support or customization requests, refer to:
- React documentation: https://react.dev
- Tailwind CSS: https://tailwindcss.com
- EmailJS: https://www.emailjs.com/docs
- AWS S3: https://docs.aws.amazon.com/s3

---

## 📄 License

This project is ready for commercial use. Customize as needed for your business.

---

**Built with:**
- ⚡ Vite
- ⚛️ React 18
- 🎨 Tailwind CSS
- 🎯 TypeScript
- 📱 Fully Responsive
- 🚀 AWS S3 Ready
