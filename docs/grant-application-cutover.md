# In-kind tech grant intake: review and cutover

**Preview only. Do not merge for launch.** Nothing entered in this prototype is stored or sent. Use made-up details. The site keeps the current homepage and Google Form intake on a normal production build. The alternate homepage and `/apply` only appear when explicitly building with `VITE_GRANT_REVIEW_MODE=true`.

## Local review

- `npm ci`
- `npm run test:grant`
- `VITE_GRANT_REVIEW_MODE=true npm run dev` or `VITE_GRANT_REVIEW_MODE=true npm run build` followed by `npm run preview`.
- The preview visits the grant application instead of the Google Form. The volunteer form remains separate and unchanged.
- Wording: 48 hours is the full volunteer engagement, from scoping through handoff. It does not promise a response or placement within 48 hours. The weekly check-in question is replaced by an optional question asking which staff role or team could give feedback during the engagement.
- The optional EIN field checks only whether the value has nine digits with an optional hyphen. It accepts an organization's EIN or a fiscal sponsor's EIN. It does not establish eligibility or verify tax status. Do not enter an SSN.

## Required before cutover

1. Add a server-side intake path that validates requests and saves a Salesforce lead. Do not put Salesforce credentials or Slack webhooks in the public website bundle.
2. Trigger a Slack receipt only after a lead is saved. Do not include the EIN or full application contents in Slack. Verify retries do not create duplicate leads or notices.
3. Verify the Salesforce receipt in the sandbox and make the public UI confirm only after persistence succeeds. Check failure/retry behavior and confirm the final privacy notice and data handling.
4. Remove the preview-only copy and enable the public grant route only after the end-to-end save and receipt test passes. Replace the old Google Form entry point on the site then. This change does not archive or edit the Google Form itself.
