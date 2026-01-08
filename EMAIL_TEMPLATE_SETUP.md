# EmailJS Template Setup Guide

## Template ID
**Template ID**: `template_p3u9mao`

Yeh same template sabhi forms ke liye use hoga:
- ✅ Volunteer Registration
- ✅ Bulk Registration
- ✅ Sponsorship Inquiry
- ✅ Pacer & Ambassador Application
- ✅ Contact Us Form

## Template Content

EmailJS Dashboard mein template (`template_p3u9mao`) mein yeh content add karo:

### Subject:
```
New {{form_type}} Submission
```

### Content:
```
=== FORM SUBMISSION ===

Form Type: {{form_type}}

=== COMPLETE FORM DATA (JSON) ===

{{form_data_json}}

=== INDIVIDUAL FIELDS ===

{% if name %}
Name: {{name}}
{% endif %}

{% if first_name %}
First Name: {{first_name}}
{% endif %}

{% if last_name %}
Last Name: {{last_name}}
{% endif %}

{% if company_name %}
Company Name: {{company_name}}
{% endif %}

{% if contact_person %}
Contact Person: {{contact_person}}
{% endif %}

{% if contact_person_name %}
Contact Person Name: {{contact_person_name}}
{% endif %}

Email: {{email}}

{% if phone %}
Phone: {{phone}}
{% endif %}

{% if mobile %}
Mobile: {{mobile}}
{% endif %}

{% if company %}
Company: {{company}}
{% endif %}

{% if subject %}
Subject: {{subject}}
{% endif %}

{% if designation %}
Designation: {{designation}}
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

{% if privacy_terms_accepted %}
Privacy Terms Accepted: {{privacy_terms_accepted}}
{% endif %}

{% if sms_authorization %}
SMS Authorization: {{sms_authorization}}
{% endif %}

{% if profile_image %}
Profile Image: {{profile_image}}
{% endif %}

---
Reply To: {{reply_to}}
```

## Template Settings

EmailJS Template settings mein:

- **To Email**: `ashishpimple346@gmail.com`
- **From Name**: `{{form_type}}`
- **Reply To**: `{{reply_to}}`

## How It Works

1. **Same Template for All Forms**: 
   - Sabhi forms (`template_p3u9mao`) use karte hain
   - `{{form_type}}` variable se form type identify hota hai:
     - "Volunteer Registration"
     - "Bulk Registration Request"
     - "Sponsorship Inquiry"
     - "Pacer & Ambassador Application"
     - "Contact Us Form"

2. **Complete Form Data**:
   - `{{form_data_json}}` mein complete form data JSON format mein aata hai
   - Isse aapko sabhi fields ek saath mil jayengi

3. **Individual Fields**:
   - Individual fields bhi available hain agar aap unhe separately use karna chahte ho
   - `{% if variable %}` se optional fields handle hote hain

## Setup Steps

1. **EmailJS Dashboard**: https://dashboard.emailjs.com/
2. **Email Templates** → `template_p3u9mao` kholo
3. **Subject** field mein: `New {{form_type}} Submission`
4. **Content** field mein: Upar wala content paste karo
5. **Settings**:
   - To Email: `ashishpimple346@gmail.com`
   - From Name: `{{form_type}}`
   - Reply To: `{{reply_to}}`
6. **"Publish"** button click karo
7. **"Save"** karo

## Example Email Output

Email mein aisa dikhega:

```
=== FORM SUBMISSION ===

Form Type: Sponsorship Inquiry

=== COMPLETE FORM DATA (JSON) ===

{
  "companyName": "ABC Corp",
  "contactPerson": "John Doe",
  "email": "john@example.com",
  "phone": "1234567890",
  "sponsorshipLevel": "Gold",
  "websiteUrl": "https://example.com",
  "companyInfo": "We are a leading company..."
}

=== INDIVIDUAL FIELDS ===

Company Name: ABC Corp
Contact Person: John Doe
Email: john@example.com
Phone: 1234567890
Sponsorship Level: Gold
Website URL: https://example.com
Company Info: We are a leading company...

---
Reply To: john@example.com
```

## Important Notes

- ✅ **One Template for All**: Same template sabhi forms ke liye
- ✅ **Form Type Detection**: `{{form_type}}` se form type pata chal jata hai
- ✅ **Complete Data**: `{{form_data_json}}` mein complete object milta hai
- ✅ **Individual Fields**: Individual fields bhi available hain
- ✅ **Template Must Be Published**: Template ko "Publish" karna zaroori hai

## Verification

Template setup ke baad:
1. Template "Published" status mein hona chahiye
2. Test email bhej kar verify karo
3. Form submit karke test karo
4. Email mein complete data aana chahiye



