# Contact Form Setup with SendGrid

This project includes a contact form integrated with SendGrid for reliable email delivery.

## Setup Instructions

### 1. SendGrid Configuration

1. **Create a SendGrid Account**
   - Go to [SendGrid](https://sendgrid.com/) and create an account
   - Verify your account and complete the setup

2. **Create an API Key**
   - Navigate to Settings > API Keys
   - Click "Create API Key"
   - Choose "Restricted Access" and give it the following permissions:
     - Mail Send: Full Access
   - Copy the generated API key

3. **Verify Sender Identity**
   - Go to Settings > Sender Authentication
   - Verify your domain or single sender email (martina@codetastic.io)

### 2. Environment Variables

Create a `.env` file in the root directory with:

```env
SENDGRID_API_KEY=your_actual_sendgrid_api_key
FROM_EMAIL=noreply@codetastic.io
TO_EMAIL=martina@codetastic.io
```

### 3. Deployment Setup

#### For Netlify:
1. In your Netlify dashboard, go to Site Settings > Environment Variables
2. Add the environment variables:
   - `SENDGRID_API_KEY`: Your SendGrid API key
   - `FROM_EMAIL`: noreply@codetastic.io
   - `TO_EMAIL`: martina@codetastic.io

#### For Vercel:
1. In your Vercel dashboard, go to Project Settings > Environment Variables
2. Add the same environment variables as above

### 4. Testing

1. **Local Testing**
   - Install Netlify CLI: `npm install -g netlify-cli`
   - Run: `netlify dev`
   - The contact form will be available at the local development URL

2. **Production Testing**
   - Deploy your site
   - Test the contact form to ensure emails are being sent and received

### 5. Features

- **Form Validation**: Client-side validation using Zod schema
- **Auto-Reply**: Users receive a confirmation email
- **Responsive Design**: Works on all device sizes
- **Internationalization**: Supports German translations
- **Error Handling**: Graceful error handling with user feedback
- **Accessibility**: Proper labels and ARIA attributes

### 6. Customization

#### Email Templates
The email templates are defined in `netlify/functions/contact.ts`. You can customize:
- Email styling
- Content structure
- Auto-reply message

#### Form Fields
To add or modify form fields:
1. Update the Zod schema in `ContactForm.tsx`
2. Add the field to the form UI
3. Update the email template in the serverless function

#### Translations
Add or modify translations in:
- `src/i18n/locales/de.json` (German)
- Create additional locale files as needed

### 7. Security Considerations

- API keys are stored as environment variables (never in code)
- Form includes CSRF protection through SameSite cookies
- Input validation on both client and server side
- Rate limiting can be added to the serverless function if needed

### 8. Monitoring

Consider setting up:
- SendGrid webhook for delivery tracking
- Error monitoring (e.g., Sentry)
- Analytics for form submissions

## Troubleshooting

### Common Issues:

1. **Emails not sending**
   - Check SendGrid API key is correct
   - Verify sender authentication in SendGrid
   - Check environment variables are set correctly

2. **Form validation errors**
   - Check browser console for JavaScript errors
   - Verify Zod schema matches form fields

3. **Deployment issues**
   - Ensure environment variables are set in deployment platform
   - Check serverless function logs for errors

### Support

For issues with this setup, contact the development team or check the SendGrid documentation.
