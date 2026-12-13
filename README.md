# Campus Connect — Event Registration Form

A responsive, accessible college event registration form built with semantic HTML, CSS and vanilla JavaScript.

## Live demo

https://anuraggupta0.github.io/event-registration-form/

## Features

- Responsive event registration layout with workshop cards
- Required name, email, phone, year, workshop and terms fields
- Email rule: `something@something.something`; surrounding spaces are trimmed
- Phone rule: exactly 10 digits; spaces and letters are not accepted
- All field errors appear together on an invalid submission
- Exact required-field messages match the supplied VirtualWorks test inputs
- Errors clear when the corresponding field is corrected
- Accessible labels, `aria-describedby`, `aria-invalid` and live error announcements
- Keyboard-friendly controls with visible focus indicators
- Confirmation summary appears without a page reload

## Validation rules

| Field | Rule |
|---|---|
| Name | Must contain at least one non-space character |
| Email | Must match `something@something.something` |
| Phone | Must contain exactly 10 digits, with no spaces or letters |
| Year of study | One option must be selected |
| Workshop | One workshop must be selected |
| Terms | Checkbox must be accepted |

## Required validation messages

- Name: **Name is required**
- Email: **Email is required**
- Phone: **Phone is required**
- Year: **Choose your year of study**
- Workshop: **Choose a workshop**
- Terms: **Please accept the terms**

## Run locally

Open `index.html` in a browser. No build tools or dependencies are required. An internet connection is used only to load the optional Google Fonts; the form itself works without them.

## Publish with GitHub Pages

1. Open **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select branch **main** and folder **/(root)**, then click **Save**.
4. Wait for GitHub Pages to publish the live demo URL above.

## Test checklist

- [ ] Submit the empty form: all field errors appear together.
- [ ] Test valid and invalid email values from `form_test_inputs.md`.
- [ ] Test 9, 10 and 11 digit phone values, spaces and letters.
- [ ] Enter a name containing only spaces.
- [ ] Leave year, workshop and terms unselected.
- [ ] Correct each field and confirm its error clears.
- [ ] Submit valid values: the confirmation summary appears without reloading.
- [ ] Complete the form using only the keyboard and check visible focus.
