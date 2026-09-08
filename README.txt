# Karachi Football Academy Website

A responsive premium/elite football academy website for KFA, Karachi.

## Files
- `index.html` — main website
- `style.css` — design and responsive layout
- `script.js` — animations, mobile menu, registration form interaction
- `assets/kfa-logo.jpg` — supplied academy logo
- `assets/kfa-season.jpg` — supplied season poster
- `assets/kfa-players.jpg` — supplied player photo

## Run in VS Code
1. Open this folder in VS Code.
2. Install the **Live Server** extension if needed.
3. Right-click `index.html` → **Open with Live Server**.

The registration form is front-end only because no backend, email address, or WhatsApp number was provided. The Google Maps button opens the academy address in Google Maps.


## Trial requests
The "REQUEST A TRIAL" form sends submissions to:
fatmj812@gmail.com

It uses FormSubmit so the static website can send the form without a custom backend. FormSubmit may require a one-time confirmation/activation of the receiving email address on the first submission.


IMPORTANT:
- The form now uses the FormSubmit AJAX endpoint at https://formsubmit.co/ajax/fatmj812@gmail.com.
- FormSubmit requires the receiving email address to be activated once before submissions are delivered.
- The website must be opened from a web server/hosting environment for the AJAX request to work reliably.
