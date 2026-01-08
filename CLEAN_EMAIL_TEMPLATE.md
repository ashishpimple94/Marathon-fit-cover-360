# Clean Email Template (Without Template Code)

## Subject:
```
New {{form_type}} Submission
```

## Content (Clean Format):
```
=== FORM SUBMISSION ===

Form Type: {{form_type}}

=== COMPLETE FORM DATA (JSON) ===

{{form_data_json}}

=== FORM DETAILS ===

Name: {{name}}
First Name: {{first_name}}
Last Name: {{last_name}}
Company Name: {{company_name}}
Contact Person: {{contact_person}}
Contact Person Name: {{contact_person_name}}
Email: {{email}}
Phone: {{phone}}
Mobile: {{mobile}}
Company: {{company}}
Subject: {{subject}}
Designation: {{designation}}
Sponsorship Level: {{sponsorship_level}}
Website URL: {{website_url}}
Company Info: {{company_info}}
Preferred Area: {{preferred_area}}
Available Date Start: {{available_date_start}}
Available Date End: {{available_date_end}}
Time Availability: {{time_availability}}
Why Volunteer: {{why_volunteer}}
Number of Participants: {{number_of_participants}}
Organization Name: {{organization_name}}
Additional Requirements: {{additional_requirements}}
Role Preference: {{role_preference}}
Experience: {{experience}}
Privacy Terms Accepted: {{privacy_terms_accepted}}
SMS Authorization: {{sms_authorization}}
Profile Image: {{profile_image}}

---
Reply To: {{reply_to}}
```

## Alternative: Only JSON Format (Recommended)

Agar aapko sirf clean JSON chahiye, to yeh use karo:

### Subject:
```
New {{form_type}} Submission
```

### Content:
```
=== FORM SUBMISSION ===

Form Type: {{form_type}}

=== COMPLETE FORM DATA ===

{{form_data_json}}

---
Reply To: {{reply_to}}
```

Yeh format zyada clean hai kyunki:
- ✅ Sirf actual data dikhega
- ✅ Template code nahi dikhega
- ✅ JSON format mein sab kuch milega
- ✅ Easy to read



