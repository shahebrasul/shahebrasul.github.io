# Shahebur Rasul · Portfolio

A personal portfolio website built with plain HTML, CSS, and JavaScript. No framework, build process, or installation required.

**Website:** https://shahebrasul.github.io/

## Preview Locally

Open `index.html` in your browser to preview the website.

For a more reliable local testing experience, use VS Code with the Live Server extension.

The site uses relative internal links, so its folder structure works both locally and on GitHub Pages.

## Project Structure

```text
.
├── index.html
├── about/
│   └── index.html
├── contact/
│   └── index.html
├── creative/
│   ├── index.html
│   └── ...
├── resume/
│   └── index.html
├── toolkit/
│   └── index.html
├── work/
│   ├── index.html
│   └── ...
├── assets/
│   ├── css/
│   │   └── main.css
│   ├── js/
│   │   └── main.js
│   ├── img/
│   └── files/
├── 404.html
├── robots.txt
├── sitemap.xml
└── .nojekyll
```

## Main Features

- Responsive layout for desktop and mobile.
- Light and dark themes.
- Mobile navigation.
- Search and category filters for work samples.
- Bengali and English language switching for creative writing.
- Printable resume and downloadable CV.
- Contact form with Web3Forms integration.
- SEO metadata and structured data.
- Sitemap and robots.txt.

## Configuration

Most shared settings are managed from one location:

`assets/js/main.js`

### Email and Social Links

The `SITE` object contains the contact email and profile links.

Update the URLs there to change social links across the website. Leave an optional profile URL empty to hide that link.

### Contact Form

The contact form uses Web3Forms for submission delivery.

The configuration is located in `assets/js/main.js`:

```js
form: {
  provider: "web3forms",
  endpoint: "",
  accessKey: "YOUR_ACCESS_KEY"
},
```

Replace `YOUR_ACCESS_KEY` with your Web3Forms access key.

The form includes client-side validation, submission status messages, and a success state.

## Images

Website images are stored in:

`assets/img/`

The CV PDF is stored in:

`assets/files/shahebur-rasul-cv.pdf`

When replacing an image, keep its existing filename and dimensions where possible to avoid unnecessary HTML changes.

## Creative Writing

Creative writing samples are organized under:

`creative/`

Each story has its own page. Where translations are available, the language switcher lets readers move between Bengali and English versions.

To add a new story:

1. Create a folder for the story under `creative/`.
2. Add its `index.html` page.
3. Add a matching entry to `creative/index.html`.

## Resume and CV

The printable resume is available at:

`resume/index.html`

The downloadable PDF is:

`assets/files/shahebur-rasul-cv.pdf`

After updating professional experience, update the resume page and regenerate the PDF using the browser's Print → Save as PDF option.

## Deployment

This website is hosted using GitHub Pages.

To deploy:

1. Create a repository named `shahebrasul.github.io`.
2. Upload the contents of the portfolio folder to the repository root.
3. Open **Settings → Pages**.
4. Select **Deploy from a branch**.
5. Choose the `main` branch and `/ (root)` folder.
6. Save the settings.

Keep the `.nojekyll` file in the repository root.

After deployment, verify the homepage, internal pages, images, contact form, and downloadable CV.

## Search Engine Setup

The repository includes:

- `sitemap.xml`
- `robots.txt`

After publishing, add the website to [Google Search Console](https://search.google.com/search-console) and submit the sitemap.

---

## Copyright

© 2026 Shahebur Rasul. All rights reserved.

The source code, design, and written content of this
website may not be reproduced, redistributed, or
used commercially without prior written permission.

---

Built with HTML, CSS, and JavaScript.
