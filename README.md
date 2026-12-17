# Eat Right Nutrition Center website

A responsive static website starter for Eat Right Nutrition Center. The project uses HTML, CSS, and vanilla JavaScript.

## Project files

- `index.html` — website structure and page content
- `css/style.css` — responsive styling, layout, and animations
- `js/script.js` — mobile navigation, current year, and scroll-reveal effects
- `index-standalone-backup.html` — original single-file version for backup/reference

## Preview locally

1. Extract this ZIP file.
2. Open `index.html` in a modern browser.
3. For a more realistic local preview, use a simple local web server or the Live Server extension in Visual Studio Code.

The Google Fonts and Unsplash photographs are loaded from the internet, so those elements require an internet connection. Replace sample photographs with images you own or are licensed to use before launch.

## Publish with Cloudflare Pages + GitHub

1. Create a GitHub repository and upload the contents of this project folder.
2. In Cloudflare, open **Workers & Pages** and create a Pages project connected to that GitHub repository.
3. Choose the static/None framework preset.
4. Set the build command to `exit 0` (or leave it empty if Cloudflare permits) and the build output directory to `.`.
5. Deploy, then test the generated `pages.dev` address.
6. Add a custom domain under the Pages project's **Custom domains** settings when ready.

## Use with Claude and ChatGPT

- Give Claude the whole project folder (or upload the ZIP) and ask it to inspect before changing files.
- Ask ChatGPT to review the updated files for mobile layout, accessibility, working links, and code errors.
- Keep a backup or use Git commits before significant changes.

## Enquiry form setup

The "Got a question? Ask us." form in the contact section asks for a name, email, an optional phone number, what the visitor is curious about, whether they have visited before, and an optional question. It does not send anything until you connect it. Open `index.html`, find `<form class="enquiry-form" ... data-endpoint="">`, and fill in `data-endpoint`:

- **Empty (default):** visitors see a polite message asking them to visit in person. Nothing is sent.
- **`mailto:your-address`:** opens the visitor's email app with their answers pre-filled. Needs no account, but the visitor must press send.
- **A form service address** (for example Formspree, Web3Forms or Basin): messages are sent to your inbox. Create an account with the service, copy the address it gives you into `data-endpoint`, and send a test message.

Do not collect health information through the form. Confirm Canadian privacy and anti-spam requirements (PIPEDA, CASL) for how you store and use the details you receive.

## Before publishing

- Confirm the business name, address, phone, email, opening hours, and social links. The current draft only includes a directions link.
- Replace sample images with approved business photos where possible.
- Verify rights and license terms for every image, font, logo, and other asset. Unsplash image URLs are external references; this ZIP does not include or grant ownership of those images.
- Review all Herbalife trademark use, distributor disclosures, product descriptions, and advertising claims against current Canadian requirements and your actual business relationship. The included disclaimer is a draft, not legal approval.
- Add a privacy policy (and link it beside the form's agreement checkbox) because the enquiry form collects names and email addresses. Choose how the form sends messages (see below) and test it before launch.
- Test on mobile and desktop and check all links before launch.

## Notes

This is a static website starter, not a complete business website configuration. It does not include domain registration, hosting credentials, analytics, a backend, an email service, or a functioning form submission service.
