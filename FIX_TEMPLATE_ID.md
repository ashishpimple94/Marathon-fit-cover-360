# Fix Template ID Error

## Error
```
The template ID not found. To find this ID, visit https://dashboard.emailjs.com/admin/templates
```

## Solution

### Step 1: EmailJS Dashboard Mein Template ID Find Karo

1. **EmailJS Dashboard kholo**: https://dashboard.emailjs.com/
2. **Login** karo
3. Left menu se **"Email Templates"** par click karo
4. Apne templates ki list dikhegi

### Step 2: Template ID Copy Karo

1. Agar template already hai:
   - Template par click karo
   - Template ID copy karo (example: `template_abc123`)
   
2. Agar template nahi hai:
   - **"Create New Template"** button click karo
   - Template name: "Marathon Form Submission"
   - Template content (neeche dekho)
   - **"Save"** karo
   - Template ID copy karo

### Step 3: Template Content (Agar Naya Template Bana Rahe Ho)

**Subject:**
```
New {{form_type}} Submission
```

**Content:**
```
=== FORM SUBMISSION ===

Form Type: {{form_type}}

{% if company_name %}
Company Name: {{company_name}}
{% endif %}

{% if contact_person %}
Contact Person: {{contact_person}}
{% endif %}

{% if name %}
Name: {{name}}
{% endif %}

Email: {{email}}

{% if phone %}
Phone: {{phone}}
{% endif %}

{% if mobile %}
Mobile: {{mobile}}
{% endif %}

{% if sponsorship_level %}
Sponsorship Level: {{sponsorship_level}}
{% endif %}

{% if website_url %}
Website URL: {{website_url}}
{% endif %}

{% if company_info %}
Company Info: {{company_info}}
{% endif %}

{% if preferred_area %}
Preferred Area: {{preferred_area}}
{% endif %}

{% if available_date_start %}
Available Date Start: {{available_date_start}}
{% endif %}

{% if available_date_end %}
Available Date End: {{available_date_end}}
{% endif %}

{% if time_availability %}
Time Availability: {{time_availability}}
{% endif %}

{% if why_volunteer %}
Why Volunteer: {{why_volunteer}}
{% endif %}

{% if number_of_participants %}
Number of Participants: {{number_of_participants}}
{% endif %}

{% if organization_name %}
Organization Name: {{organization_name}}
{% endif %}

{% if additional_requirements %}
Additional Requirements: {{additional_requirements}}
{% endif %}

{% if role_preference %}
Role Preference: {{role_preference}}
{% endif %}

{% if experience %}
Experience: {{experience}}
{% endif %}

---
Reply To: {{reply_to}}
```

**Template Settings:**
- **To Email**: `ashishpimple346@gmail.com`
- **From Name**: `{{form_type}}`
- **Reply To**: `{{reply_to}}`

### Step 4: Template Publish Karo

1. Template ko **"Publish"** karo
2. **"Save"** karo

### Step 5: .env File Update Karo

Template ID milne ke baad, `.env` file mein update karo:

```env
REACT_APP_EMAILJS_SERVICE_ID=service_az6v0qh
REACT_APP_EMAILJS_TEMPLATE_ID=YOUR_ACTUAL_TEMPLATE_ID_HERE
REACT_APP_EMAILJS_PUBLIC_KEY=zaTr8HLWY7fyzGJ5b
```

### Step 6: Server Restart

```bash
npm start
```

## Quick Check

1. EmailJS Dashboard → Email Templates
2. Template list mein check karo
3. Template ID copy karo (example: `template_xyz789`)
4. `.env` file mein update karo
5. Server restart karo

## Important

- Template ID format: `template_` se start hota hai
- Template **published** hona chahiye
- Template **active** hona chahiye



