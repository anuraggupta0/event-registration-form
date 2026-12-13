# College Event Registration Form

A responsive, accessible college event registration form built with HTML, CSS and vanilla JavaScript.

## Live demo

https://anuraggupta0.github.io/event-registration-form/

## Features

- Required name, email, phone, year, workshop and terms fields
- JavaScript validation for email format and exactly 10 phone digits
- All validation errors shown together on an invalid submission
- Field-level errors clear when the corresponding field is corrected
- Accessible labels, `aria-describedby`, `aria-invalid` and live error announcements
- Keyboard-friendly controls and visible focus indicators
- Confirmation summary appears without a page reload

## Run locally

Open `index.html` in a browser. No build tools or dependencies are required.

## Publish with GitHub Pages

1. Open **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select branch **main** and folder **/(root)**, then click **Save**.
4. Wait for GitHub Pages to publish the live demo URL above.

## Validation checklist

- [ ] Submit the empty form: all field errors appear together.
- [ ] Correct each field: its error clears.
- [ ] Enter an invalid email: an email-format error appears.
- [ ] Enter fewer or more than 10 phone digits: a phone error appears.
- [ ] Submit valid values: the confirmation summary appears without reloading.
- [ ] Complete the form using only Tab, Shift+Tab, arrow keys, Space and Enter.
