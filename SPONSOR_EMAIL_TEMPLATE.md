# Sponsorship Form Email Template

## Subject:
```
New {{form_type}} Submission
```

## Content (Clean Format):
```
=== FORM SUBMISSION ===

Form Type: {{form_type}}

=== COMPLETE FORM DATA ===

{{form_data_json}}

---
Reply To: {{reply_to}}
```

Yeh same format hai jo sabhi forms ke liye use hota hai. `{{form_data_json}}` mein complete sponsorship form data JSON format mein aayega.

## Expected Email Output:

```
=== FORM SUBMISSION ===

Form Type: Sponsorship Inquiry

=== COMPLETE FORM DATA ===

{
  "companyName": "ABC Corp",
  "contactPerson": "John Doe",
  "email": "john@example.com",
  "phone": "1234567890",
  "sponsorshipLevel": "Gold",
  "websiteUrl": "https://example.com",
  "companyInfo": "We are a leading company..."
}

---
Reply To: john@example.com
```

## Template Settings:

- **To Email**: `ashishpimple346@gmail.com`
- **From Name**: `{{form_type}}`
- **Reply To**: `{{reply_to}}`

## Note:

Yeh same template (`template_buuvivl`) sabhi forms ke liye use hota hai:
- ✅ Volunteer Registration
- ✅ Bulk Registration
- ✅ Sponsorship Inquiry
- ✅ Pacer & Ambassador Application
- ✅ Contact Us Form

`{{form_type}}` variable automatically form type detect kar leta hai.



