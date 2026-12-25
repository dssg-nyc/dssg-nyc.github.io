# Grant site: what is live and what is left

The grant page is the homepage. Every Apply button (and `/apply`) goes to the existing Google Form "Request for Pro Bono Service & Registration". The built-in application form (`GrantApplication.jsx`) is kept but not routed, because it does not save anything yet.

## Before routing the built-in form

1. Save each application to a Salesforce Lead (Web-to-Lead or a server-side route). Do not put Salesforce credentials in the public website bundle.
2. Send the approved receipt and staff alert emails only after a Lead is saved.
3. Test a real submission end to end, including failure and retry behavior, and confirm the privacy notice.
4. Remove the review-mode copy in `GrantApplication.jsx` and point Apply at `/apply`.
