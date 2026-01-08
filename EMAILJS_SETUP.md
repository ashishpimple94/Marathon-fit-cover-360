# EmailJS Setup Instructions

## How to Configure Email Sending

To enable email functionality for form submissions, you need to set up EmailJS:

### Step 1: Create EmailJS Account
1. Go to https://www.emailjs.com/
2. Sign up for a free account
3. Verify your email address

### Step 2: Create Email Service
1. In EmailJS dashboard, go to "Email Services"
2. Click "Add New Service"
3. Choose your email provider (Gmail, Outlook, etc.)
4. Follow the setup instructions
5. Copy your **Service ID**

### Step 3: Create Email Template
1. Go to "Email Templates"
2. Click "Create New Template"
3. Use this template structure:

**Subject:** New {{form_type}} Submission

**Body:**
```
Form Type: {{form_type}}

{{#if name}}Name: {{name}}{{/if}}
{{#if first_name}}First Name: {{first_name}}{{/if}}
{{#if last_name}}Last Name: {{last_name}}{{/if}}
{{#if email}}Email: {{email}}{{/if}}
{{#if mobile}}Mobile: {{mobile}}{{/if}}
{{#if phone}}Phone: {{phone}}{{/if}}
{{#if company}}Company: {{company}}{{/if}}
{{#if company_name}}Company Name: {{company_name}}{{/if}}
{{#if contact_person}}Contact Person: {{contact_person}}{{/if}}
{{#if contact_person_name}}Contact Person Name: {{contact_person_name}}{{/if}}
{{#if designation}}Designation: {{designation}}{{/if}}
{{#if subject}}Subject: {{subject}}{{/if}}
{{#if preferred_area}}Preferred Area: {{preferred_area}}{{/if}}
{{#if available_date_start}}Available Date Start: {{available_date_start}}{{/if}}
{{#if available_date_end}}Available Date End: {{available_date_end}}{{/if}}
{{#if time_availability}}Time Availability: {{time_availability}}{{/if}}
{{#if why_volunteer}}Why Volunteer: {{why_volunteer}}{{/if}}
{{#if role_preference}}Role Preference: {{role_preference}}{{/if}}
{{#if experience}}Experience: {{experience}}{{/if}}
{{#if number_of_participants}}Number of Participants: {{number_of_participants}}{{/if}}
{{#if organization_name}}Organization Name: {{organization_name}}{{/if}}
{{#if additional_requirements}}Additional Requirements: {{additional_requirements}}{{/if}}
{{#if sponsorship_level}}Sponsorship Level: {{sponsorship_level}}{{/if}}
{{#if website_url}}Website URL: {{website_url}}{{/if}}
{{#if company_info}}Company Info: {{company_info}}{{/if}}
{{#if privacy_terms_accepted}}Privacy Terms Accepted: {{privacy_terms_accepted}}{{/if}}
{{#if sms_authorization}}SMS Authorization: {{sms_authorization}}{{/if}}

Reply to: {{reply_to}}
```

4. Copy your **Template ID**

### Step 4: Get Public Key
1. Go to "Account" → "General"
2. Copy your **Public Key**

### Step 5: Configure in Code
1. Create a `.env` file in the root directory
2. Add these variables:

```
REACT_APP_EMAILJS_SERVICE_ID=your_service_id_here
REACT_APP_EMAILJS_TEMPLATE_ID=your_template_id_here
REACT_APP_EMAILJS_PUBLIC_KEY=your_public_key_here
```

3. Or directly update `src/services/emailService.js`:

```javascript
const SERVICE_ID = 'your_service_id_here';
const TEMPLATE_ID = 'your_template_id_here';
const PUBLIC_KEY = 'your_public_key_here';
```

### Step 6: Restart Development Server
After adding environment variables, restart your development server:
```bash
npm start
```

## Email Recipient
All emails will be sent to: **ashishpimple346@gmail.com**

## Testing
1. Fill out any form on the website
2. Submit the form
3. Check your email inbox (ashishpimple346@gmail.com)
4. You should receive the form submission details

## Troubleshooting
- If emails don't send, check browser console for errors
- Verify all IDs and keys are correct
- Make sure EmailJS service is active
- Check email template variables match the code

