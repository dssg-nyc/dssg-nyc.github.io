# Grant application: Salesforce Web-to-Lead

`/apply` posts to Salesforce Web-to-Lead. Field IDs and the org ID are in `src/data/webToLead.json`. While `recaptchaSiteKey` is empty, every Apply button goes to the existing Google Form instead.

## Before merging

1. Create a reCAPTCHA v2 checkbox key for nyc-dssg.org.
2. In Salesforce, save the key pair under the name `nyc_dssg_org` (Web-to-Lead reCAPTCHA API Key Pairs).
3. Put the site key (public) in `recaptchaSiteKey`. The secret key stays in Salesforce only.

## Right after merging

Send one labeled test application from the live site, check every field on the Lead, then delete it. Salesforce returns the applicant to the thank-you screen without confirming the Lead was saved.

Receipt and staff alert emails are configured in Salesforce, after their wording is approved.
