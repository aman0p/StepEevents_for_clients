# Resend Mailer Setup Guide

This guide will help you set up Resend mailer for your contact form.

## 🚀 Quick Setup

### 1. Get Resend API Key

1. Go to [resend.com](https://resend.com) and create an account
2. Navigate to the API Keys section
3. Create a new API key
4. Copy the API key

### 2. Configure Environment Variables

Create a `.env.local` file in your project root and add:

```env
# Resend Email Configuration
RESEND_API_KEY=your_resend_api_key_here

# Email Addresses
FROM_EMAIL=noreply@yourdomain.com
ADMIN_EMAIL=admin@yourdomain.com
```

### 3. Verify Domain (Optional but Recommended)

1. In your Resend dashboard, go to Domains
2. Add your domain (e.g., `yourdomain.com`)
3. Follow the DNS configuration instructions
4. Wait for domain verification

## 📧 Email Templates

The system includes two email templates:

### 1. Admin Notification Email
- Sent to your admin email
- Contains all form submission details
- Professional layout with contact information

### 2. User Confirmation Email
- Sent to the person who submitted the form
- Thank you message with response time expectations
- Professional branding

## 🔧 API Endpoints

### POST `/api/contact`
Handles contact form submissions:
- Validates form data using Zod
- Sends notification email to admin
- Sends confirmation email to user
- Returns success/error responses

### GET `/api/contact`
Test endpoint to verify email service:
- Sends a test email to admin
- Useful for debugging email configuration

## 🧪 Testing

### Test Email Service
```bash
curl http://localhost:3000/api/contact
```

### Test Contact Form
1. Fill out the contact form on your website
2. Submit the form
3. Check your admin email for the notification
4. Check the user's email for the confirmation

## 📁 File Structure

```
src/
├── lib/
│   ├── email-templates/
│   │   └── contact-form.tsx    # Email templates
│   ├── services/
│   │   └── resend-mailer.ts    # Email service
│   └── schemas/
│       └── contact.ts          # Form validation
├── app/
│   ├── api/
│   │   └── contact/
│   │       └── route.ts        # API endpoint
│   └── components/
│       └── contact-form/
│           └── index.tsx       # Contact form component
```

## 🛠️ Customization

### Modify Email Templates
Edit `src/lib/email-templates/contact-form.tsx` to customize:
- Email styling and layout
- Content and messaging
- Brand colors and fonts

### Add New Email Types
1. Create new template in `email-templates/`
2. Add method to `ResendMailerService`
3. Update API route if needed

### Environment Variables
- `RESEND_API_KEY`: Your Resend API key
- `FROM_EMAIL`: Sender email address
- `ADMIN_EMAIL`: Admin notification email

## 🔒 Security

- API keys are stored in environment variables
- Form data is validated using Zod schemas
- Error handling prevents sensitive data exposure
- Rate limiting can be added for production

## 🚨 Troubleshooting

### Common Issues

1. **"Invalid API Key"**
   - Verify your Resend API key is correct
   - Check if the key has proper permissions

2. **"Domain not verified"**
   - Complete domain verification in Resend dashboard
   - Use a verified domain for FROM_EMAIL

3. **"Email not received"**
   - Check spam/junk folders
   - Verify email addresses are correct
   - Test with the GET endpoint first

### Debug Mode
Enable debug logging by adding to your API route:
```typescript
console.log('Email results:', emailResults);
```

## 📈 Production Considerations

1. **Rate Limiting**: Add rate limiting to prevent spam
2. **Email Validation**: Verify email addresses before sending
3. **Error Monitoring**: Set up error tracking (Sentry, etc.)
4. **Email Analytics**: Monitor email delivery rates
5. **Backup Service**: Consider backup email service

## 🎉 Success!

Your contact form is now powered by Resend! Users will receive professional confirmation emails, and you'll get detailed notifications for all submissions.
