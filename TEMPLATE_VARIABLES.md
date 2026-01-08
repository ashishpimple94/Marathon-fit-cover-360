# EmailJS Template Variables Guide

## Template ID Updated
✅ `template_p3u9mao`

## Required Template Variables

EmailJS template (`template_p3u9mao`) mein yeh variables hona chahiye:

### Common Variables (All Forms)
- `{{form_type}}` - Form type (e.g., "Volunteer Registration", "Sponsorship Inquiry")
- `{{email}}` - User email
- `{{reply_to}}` - Reply to email
- `{{to_email}}` - Recipient email

### Volunteer Registration Form
- `{{name}}` - Full name
- `{{mobile}}` - Mobile number
- `{{preferred_area}}` - Preferred area
- `{{available_date_start}}` - Available date start
- `{{available_date_end}}` - Available date end
- `{{time_availability}}` - Time availability
- `{{why_volunteer}}` - Why volunteer
- `{{profile_image}}` - Profile image name

### Bulk Registration Form
- `{{contact_person_name}}` - Contact person name
- `{{designation}}` - Designation
- `{{mobile}}` - Mobile number
- `{{email}}` - Email
- `{{number_of_participants}}` - Number of participants
- `{{organization_name}}` - Organization name
- `{{additional_requirements}}` - Additional requirements

### Sponsorship Inquiry Form
- `{{company_name}}` - Company name
- `{{contact_person}}` - Contact person
- `{{email}}` - Email
- `{{phone}}` - Phone number
- `{{sponsorship_level}}` - Sponsorship level
- `{{website_url}}` - Website URL
- `{{company_info}}` - Company info

### Pacer & Ambassador Form
- `{{name}}` - Name
- `{{email}}` - Email
- `{{mobile}}` - Mobile number
- `{{role_preference}}` - Role preference
- `{{experience}}` - Experience

### Contact Us Form
- `{{first_name}}` - First name
- `{{last_name}}` - Last name
- `{{company}}` - Company
- `{{phone}}` - Phone
- `{{email}}` - Email
- `{{subject}}` - Subject
- `{{privacy_terms_accepted}}` - Privacy terms accepted (Yes/No)
- `{{sms_authorization}}` - SMS authorization (Yes/No)

## Template Example

```
Subject: New {{form_type}}

=== FORM SUBMISSION ===

Form Type: {{form_type}}

{% if name %}
Name: {{name}}
{% endif %}

{% if company_name %}
Company Name: {{company_name}}
{% endif %}

{% if contact_person %}
Contact Person: {{contact_person}}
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

## Template Settings

- **To Email**: `ashishpimple346@gmail.com` (ya `{{to_email}}`)
- **From Name**: `{{form_type}}`
- **Reply To**: `{{reply_to}}`

## Important Notes

- Template **published** hona chahiye
- Template variables **exact match** karna chahiye
- Optional variables ke liye `{% if variable %}` use karo



