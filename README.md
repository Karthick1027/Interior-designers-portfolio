# Aarna Studio

A static interior architecture portfolio demo by SK TECH DIGITAL. The site includes the studio, a filterable project collection, individual project galleries, ten services, a design journal and a project enquiry flow. Projects, statistics and testimonials are illustrative. The interior images were generated for the demo.

## Local development

Run `npm run dev` with Node.js 22 or newer, then open `http://127.0.0.1:5173/`. The server rebuilds when files in `src/` or `public/` change. Refresh the browser to see the changes. To choose another port, run `npm run dev -- 5174`.

## Build

Run these commands with Node.js 22 or newer.

```sh
npm run lint
npm run build
```

The build writes the deployable site to `dist/`. Serve that directory with a static host that resolves directory URLs to `index.html`. The site uses relative URLs and can be hosted under a subdirectory.

## Configure the studio

Edit `src/content.mjs` for studio branding, services, projects, journal articles, contact settings and social links. Set `siteUrl` to the final public URL with a trailing slash to generate absolute canonical and Open Graph URLs. The landscape images in `public/images/` have 480px, 900px and 1440px JPEG variants. The homepage also has a 600px-wide portrait crop for phones. Instrument Serif and Geist are hosted locally with their licenses in `public/fonts/`. The Lucide icon license is in `public/licences/`.

For live enquiries, configure `studio.contact.endpoint` and/or `studio.contact.whatsapp`, then rebuild. The endpoint receives a JSON POST and should return a 2xx status only after accepting the enquiry. A cross-origin endpoint must allow the site's origin and JSON requests. Enter the WhatsApp number with its country code. With delivery settings empty, the form demonstrates validation and clearly reports that delivery is unavailable.
