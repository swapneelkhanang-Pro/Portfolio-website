# EmailJS Setup Instructions

This guide will help you set up EmailJS to receive contact form submissions via email.

## Step 1: Create an EmailJS Account

1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Click "Sign Up" and create a free account
3. Verify your email address

## Step 2: Add Email Service

1. Log in to your EmailJS dashboard: [https://dashboard.emailjs.com/](https://dashboard.emailjs.com/)
2. Go to **Email Services** in the left sidebar
3. Click **Add New Service**
4. Choose your email provider (Gmail, Outlook, etc.)
5. Follow the instructions to connect your email account
6. Note down your **Service ID** (you'll need this later)

## Step 3: Create Email Template

1. Go to **Email Templates** in the left sidebar
2. Click **Create New Template**
3. Use the following template:

**Template Name:** Contact Form

**Subject:** New Contact Form Submission: {{subject}}

**Content:**
```
You have received a new message from your portfolio contact form.

From: {{from_name}}
Email: {{from_email}}
Subject: {{subject}}

Message:
{{message}}

---
This email was sent from your portfolio website contact form.
```

4. Click **Save**
5. Note down your **Template ID** (you'll need this later)

## Step 4: Get Your Public Key

1. Go to **Account** → **General** in the left sidebar
2. Find your **Public Key** (also called API Key)
3. Copy this key

## Step 5: Update Your Code

Open `script.js` and replace the following placeholders:

1. **Replace `YOUR_PUBLIC_KEY`** (line ~112):
   ```javascript
   emailjs.init("YOUR_PUBLIC_KEY");
   ```
   With your actual EmailJS Public Key

2. **Replace `YOUR_SERVICE_ID`** (line ~144):
   ```javascript
   emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', templateParams)
   ```
   With your Service ID from Step 2

3. **Replace `YOUR_TEMPLATE_ID`** (line ~144):
   ```javascript
   emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', templateParams)
   ```
   With your Template ID from Step 3

## Step 6: Test Your Form

1. Open your portfolio website
2. Fill out the contact form
3. Submit it
4. Check your email inbox for the form submission

## Free Tier Limits

EmailJS free tier includes:
- 200 emails per month
- Basic email templates
- Standard support

If you need more, consider upgrading to a paid plan.

## Troubleshooting

### Emails not being received?
- Check your spam/junk folder
- Verify your Service ID and Template ID are correct
- Check the browser console for any error messages
- Make sure your EmailJS service is properly connected

### Getting errors in console?
- Verify your Public Key is correct
- Check that all IDs (Service ID, Template ID) are correct
- Ensure the template variables match ({{from_name}}, {{from_email}}, etc.)

## Alternative: Using Formspree (Simpler Option)

If you prefer a simpler setup without creating an account:

1. Go to [https://formspree.io/](https://formspree.io/)
2. Sign up for a free account
3. Create a new form
4. Get your form endpoint URL
5. Update the form in `index.html` to use the Formspree endpoint:

```html
<form id="contact-form" class="contact-form" action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
```

Then remove the EmailJS code and use standard form submission.

## Security Note

For production use, consider:
- Adding rate limiting
- Implementing CAPTCHA to prevent spam
- Using environment variables for sensitive keys (if using a backend)

