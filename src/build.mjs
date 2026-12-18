import { cp, mkdir, readdir, stat, unlink, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { icon } from './icons.mjs';
import {
  studio, categories, projects, services, principles, process,
  metrics, testimonials, articles, instagram
} from './content.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const dist = join(root, 'dist');
const pages = new Map();
const nav = [['Home', ''], ['About', 'about/'], ['Projects', 'projects/'], ['Services', 'services/'], ['Journal', 'journal/'], ['Contact', 'contact/']];
const escape = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const projectPath = (project) => 'projects/' + project.slug + '/';
const articlePath = (article) => 'journal/' + article.slug + '/';
const assets = new Set();

function template(route, title, description, render, cover = studio.hero) {
  const prefix = '../'.repeat(route.split('/').filter(Boolean).length) || './';
  const url = (path) => prefix + path;
  const imageUrl = (photo, size = 1440) => {
    const path = 'images/' + photo.name + '-' + size + '.jpg';
    assets.add(path);
    return url(path);
  };
  const photo = (data, options = {}) => {
    const { eager = false, sizes = '(max-width: 740px) 100vw, 52vw', className = '' } = options;
    return `<img class="${className}" src="${imageUrl(data, 900)}" srcset="${[480, 900, 1440].map((size) => imageUrl(data, size) + ' ' + size + 'w').join(', ')}" sizes="${sizes}" alt="${escape(data.alt)}" style="object-position:${escape(data.position)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'}>`;
  };
  const heroPhoto = () => `<picture><source media="(max-width: 600px) and (orientation: portrait)" srcset="${imageUrl(studio.heroMobile, 600)}">${photo(studio.hero, { eager: true, sizes: '100vw' })}</picture>`;
  const link = (path, label, type = 'text-link') => `<a class="${type}" href="${escape(url(path))}">${escape(label)} ${icon('arrow-up-right')}</a>`;
  const brand = () => `<a class="brand" href="${url('')}" aria-label="${escape(studio.name)} home"><span>${escape(studio.logo)}</span><small>${escape(studio.descriptor)}</small></a>`;
  const eyebrow = (label) => `<p class="eyebrow">${escape(label)}</p>`;
  const socialLinks = () => Object.entries(studio.socials).map(([label, href]) => `<a href="${escape(href)}" target="_blank" rel="noopener noreferrer">${escape(label)} ${icon('arrow-up-right')}</a>`).join('');
  const active = (path) => path === '' ? route === '' : route.startsWith(path);
  const navLinks = () => nav.map(([label, path]) => `<a href="${url(path)}"${active(path) ? ' aria-current="' + (route === path ? 'page' : 'true') + '"' : ''}>${label}</a>`).join('');
  const cta = () => `<section class="closing"><div class="wrap closing-inner">${eyebrow('Project enquiries')}<h2>Let’s create something<br class="desktop"> <em>beautiful together.</em></h2><p>Have a space in mind? Tell us about your project.</p>${link('contact/', 'Start a Project', 'button button-light')}</div></section>`;
  const projectCard = (project) => `<article class="project-card" data-categories="${escape(project.categories.join('|'))}">
    <a class="project-link" href="${url(projectPath(project))}">
      <div class="project-image">${photo(project.image)}<span class="image-arrow">${icon('arrow-up-right')}</span></div>
      <div class="project-meta"><span>${escape(project.type)} · ${escape(project.year)}</span><span>${escape(project.location)}</span></div><h3>${escape(project.title)}</h3>
    </a></article>`;
  const articleCard = (article) => `<article class="article-card"><a href="${url(articlePath(article))}"><div class="article-image">${photo(article.image, { sizes: '(max-width: 740px) 100vw, 34vw' })}</div><p class="eyebrow">${escape(article.category)}</p><h3>${escape(article.title)}</h3><p>${escape(article.description)}</p><span class="text-link">Read More ${icon('arrow-up-right')}</span></a></article>`;
  const intro = (label, heading, copy) => `<section class="page-intro wrap">${eyebrow(label)}<h1>${heading}</h1><p>${escape(copy)}</p></section>`;
  const contactEmail = studio.contact.email ? `<a href="mailto:${escape(studio.contact.email)}">${escape(studio.contact.email)}</a>` : '';
  const imageMeta = studio.siteUrl ? new URL('images/' + cover.name + '-1440.jpg', studio.siteUrl).href : imageUrl(cover);
  const canonical = studio.siteUrl ? new URL(route, studio.siteUrl).href : '';
  const pageTitle = title + ' | ' + studio.name;
  const view = { url, photo, heroPhoto, link, eyebrow, cta, projectCard, articleCard, intro, contactEmail };
  const main = render(view);

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${escape(pageTitle)}</title><meta name="description" content="${escape(description)}">
  <meta property="og:type" content="${route.startsWith('journal/') && route !== 'journal/' ? 'article' : 'website'}"><meta property="og:title" content="${escape(pageTitle)}">
  <meta property="og:description" content="${escape(description)}"><meta property="og:image" content="${escape(imageMeta)}"><meta property="og:image:alt" content="${escape(cover.alt)}">
  ${canonical ? `<link rel="canonical" href="${escape(canonical)}"><meta property="og:url" content="${escape(canonical)}">` : ''}
  <meta name="theme-color" content="${escape(studio.colors.ivory)}">
  <link rel="preload" href="${url('fonts/instrument-serif.woff2')}" as="font" type="font/woff2" crossorigin>
  <link rel="icon" href="${url('favicon.svg')}" type="image/svg+xml"><link rel="stylesheet" href="${url('site.css')}">
  <style>:root{${Object.entries(studio.colors).map(([key, value]) => '--' + key + ':' + value).join(';')}}</style>
  <script src="${url('site.js')}" defer></script>
  <script type="module" src="${url('firebase-analytics.js')}"></script>
</head>
<body class="${route === '' ? 'home' : 'internal'}" id="top">
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header" data-header><div class="header-inner">
    ${brand()}<nav aria-label="Primary" class="desktop-nav">${navLinks()}</nav>
    ${link('contact/', 'Start a Project', 'header-cta')}<button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-navigation" data-menu-open>Menu ${icon('menu')}</button>
  </div></header>
  <dialog class="mobile-menu" id="mobile-navigation" data-menu aria-label="Navigation"><div class="menu-top">${brand()}<button type="button" data-menu-close autofocus>Close ${icon('x')}</button></div><nav aria-label="Mobile primary">${navLinks()}</nav>${link('contact/', 'Start a Project', 'button button-light')}</dialog>
  <main id="main">${main}</main>
  <footer class="site-footer"><div class="wrap">
    <div class="footer-grid"><div>${brand()}<p>${escape(studio.description)}</p></div>
      <div><h2>Explore</h2><nav aria-label="Footer">${navLinks()}</nav></div>
      <div><h2>Services</h2><a href="${url('services/#full-home-interior-design')}">Full Home Interiors</a><a href="${url('services/#villa-interiors')}">Villa Interiors</a><a href="${url('services/#modular-kitchen-design')}">Modular Kitchens</a><a href="${url('services/#commercial-interiors')}">Commercial Interiors</a></div>
      <div><h2>Get in touch</h2><p>${escape(studio.location)}</p>${contactEmail}${link('contact/', 'Project Enquiries')}${socialLinks()}</div>
    </div><div class="footer-bottom"><p>© ${new Date().getFullYear()} ${escape(studio.name)} · A portfolio demo by ${escape(studio.credit)}</p><a href="#top">Back to top ${icon('arrow-up')}</a></div>
  </div></footer>
</body></html>`;
}

function add(route, title, description, render, cover) {
  pages.set(route, template(route, title, description, render, cover));
}

function studioIntro({ photo, eyebrow, link }) {
  return `<section id="studio" class="section wrap studio-intro">
    <div data-reveal>${eyebrow('The studio')}<h2>Designing spaces.<br><em>Defining experiences.</em></h2><p>${escape(studio.about)}</p>${link('about/', 'Explore Our Studio')}</div>
    <div class="studio-images" data-reveal><div class="studio-main">${photo(studio.aboutImage)}</div><div class="studio-detail">${photo(studio.detailImage, { sizes: '240px' })}</div></div>
  </section>`;
}

function designPhilosophy({ photo, eyebrow }) {
  return `<section class="philosophy section"><div class="wrap philosophy-inner"><div class="philosophy-image" data-reveal>${photo(studio.detailImage)}</div><div data-reveal>
    ${eyebrow('Design philosophy')}<h2>Beyond aesthetics.<br><em>Designed for living.</em></h2><p>${escape(studio.philosophy)}</p>
    <ul class="principles">${principles.map(([title, description]) => `<li><strong>${escape(title)}</strong><span>${escape(description)}</span></li>`).join('')}</ul></div></div></section>`;
}

function processSection({ eyebrow }) {
  return `<section class="section wrap"><div class="section-head" data-reveal><div>${eyebrow('Our process')}<h2>From first sketch<br><em>to final detail.</em></h2></div></div>
  <ol class="process-grid">${process.map(([title, description], index) => `<li data-reveal><span class="step" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span><h3>${escape(title)}</h3><p>${escape(description)}</p></li>`).join('')}</ol></section>`;
}

const serviceId = (title) => title.toLowerCase().replace(/[^a-z ]/g, '').trim().replace(/ +/g, '-');

add('', 'Interior Architecture & Design', studio.description, (view) => {
  const { photo, heroPhoto, eyebrow, url, link, cta, projectCard, articleCard } = view;
  return `<section class="hero">
    <div class="hero-image">${heroPhoto()}</div>
    <div class="wrap hero-content">${eyebrow('Interior architecture · ' + studio.location)}<h1>${escape(studio.tagline[0])}<br><em>${escape(studio.tagline[1])}</em></h1>
      <p>${escape(studio.description)}</p><div class="hero-actions">${link('projects/', 'Explore Our Projects', 'button button-light')}${link('contact/', 'Start a Project', 'hero-secondary')}</div>
    </div>
    <div class="wrap hero-bottom"><a href="#studio"><span class="scroll-icon">${icon('arrow-down')}</span> Scroll to explore</a><a class="hero-credit" href="${url(projectPath(projects[0]))}">The Courtyard House ${icon('arrow-up-right')}</a></div>
  </section>
  ${studioIntro(view)}
  <section class="section works"><div class="wrap"><div class="section-head" data-reveal><div>${eyebrow('Portfolio')}<h2>Selected <em>works.</em></h2><p>A collection of spaces shaped by thoughtful design and attention to detail.</p></div>${link('projects/', 'View All Projects')}</div>
    <div class="project-grid">${projects.slice(0, 4).map(projectCard).join('')}</div></div></section>
  ${designPhilosophy(view)}
  <section class="section wrap"><div class="section-head" data-reveal><div>${eyebrow('Services')}<h2>Spaces we <em>design.</em></h2></div>${link('services/', 'Explore Services')}</div>
    <div class="service-preview">${services.map((service) => `<a href="${url('services/#' + serviceId(service.title))}">${photo(service.photo, { sizes: '(max-width: 640px) 50vw, 25vw' })}<span>${escape(service.title)} ${icon('arrow-up-right')}</span></a>`).join('')}</div>
  </section>
  <div class="process-band">${processSection(view)}</div>
  <section class="section wrap figures"><div>${eyebrow('Studio in numbers')}<h2>A practice in <em>perspective.</em></h2><p class="demo-note">Illustrative figures for this portfolio demo.</p></div>
    <dl>${metrics.map(([value, label]) => `<div><dt>${escape(label)}</dt><dd>${escape(value)}</dd></div>`).join('')}</dl></section>
  <section class="testimonials section" data-testimonials><div class="wrap testimonial-inner">${eyebrow('Sample client stories')}
    ${testimonials.map((item, index) => `<figure data-quote ${index ? 'hidden' : ''}><blockquote>“${escape(item.quote)}”</blockquote><figcaption>${escape(item.name)} · ${escape(item.project)}</figcaption></figure>`).join('')}
    <div class="quote-actions" aria-label="Testimonial controls"><button type="button" data-quote-prev aria-label="Previous testimonial">${icon('arrow-left')}</button><span aria-live="polite" data-quote-count>1 / ${testimonials.length}</span><button type="button" data-quote-next aria-label="Next testimonial">${icon('arrow-right')}</button></div></div></section>
  <section class="section wrap"><div class="section-head" data-reveal><div>${eyebrow('Journal')}<h2>Notes on <em>living.</em></h2></div>${link('journal/', 'Read the Journal')}</div><div class="article-grid">${articles.slice(0, 3).map(articleCard).join('')}</div></section>
  <section class="instagram section"><div class="wrap"><div class="section-head"><div>${eyebrow('Instagram inspiration')}<h2>In the <em>details.</em></h2></div><a class="text-link" href="${escape(studio.socials.Instagram)}" target="_blank" rel="noopener noreferrer">Find Inspiration ${icon('arrow-up-right')}</a></div>
    <div class="insta-grid">${instagram.map((image) => `<a href="${escape(studio.socials.Instagram)}" target="_blank" rel="noopener noreferrer" aria-label="${escape(image.alt)} · Instagram inspiration">${photo(image, { sizes: '(max-width: 640px) 50vw, 25vw' })}<span>${icon('arrow-up-right')}</span></a>`).join('')}</div></div></section>
  ${cta()}`;
});

add('about/', 'About the Studio', studio.about, (view) => {
  const { intro, photo, cta } = view;
  return `${intro('About the studio', 'Designing spaces.<br><em>Defining experiences.</em>', studio.about)}
    <div class="wrap feature-image">${photo(studio.aboutImage, { eager: true, sizes: '100vw' })}</div>
    ${designPhilosophy(view)}${processSection(view)}${cta()}`;
});

add('projects/', 'Selected Interior Design Projects', 'Explore concept interiors for villas, apartments, kitchens and workplaces.', ({ intro, eyebrow, projectCard, cta }) => `
  ${intro('Portfolio', 'Selected <em>works.</em>', 'A collection of spaces shaped by thoughtful design and attention to detail.')}
  <section class="wrap listing" data-projects aria-label="Project gallery">${eyebrow('Filter by category')}
    <div class="filters" aria-label="Project categories">${['All Projects', ...categories].map((category, index) => `<button type="button" data-filter="${escape(category)}" aria-pressed="${index === 0}">${escape(category)}</button>`).join('')}</div>
    <p class="visually-hidden" data-project-count aria-live="polite"></p>
    <div class="project-grid">${projects.map(projectCard).join('')}</div></section>${cta()}`);

for (const project of projects) {
  add(projectPath(project), project.title, project.concept, ({ eyebrow, link, photo, cta, projectCard, url }) => {
    const related = projects.filter((item) => item !== project).sort((first, second) =>
      second.categories.filter((category) => project.categories.includes(category)).length -
      first.categories.filter((category) => project.categories.includes(category)).length).slice(0, 2);
    const gallery = [project.image, ...project.gallery];
    return `<section class="project-hero"><div class="hero-image">${photo(project.image, { eager: true, sizes: '100vw' })}</div>
      <div class="wrap project-hero-content">${eyebrow(project.type + ' · ' + project.location)}<h1>${escape(project.title)}</h1><p>${escape(project.year)} · Concept project</p></div></section>
      <section class="section wrap project-story">${link('projects/', 'All Projects')}<div><h2>${escape(project.concept)}</h2>
      <div class="story-columns"><div><h3>Client brief</h3><p>${escape(project.brief)}</p></div><div><h3>Design approach</h3><p>${escape(project.approach)}</p></div></div>
      <h3>Colour &amp; material palette</h3><ul class="palette">${project.palette.map(([label, color]) => `<li><span style="background:${escape(color)}" aria-hidden="true"></span>${escape(label)}</li>`).join('')}</ul></div></section>
      <section class="section works"><div class="wrap"><div class="section-head"><h2>Project <em>gallery.</em></h2></div>
      <div class="gallery-grid" data-gallery>${gallery.map((image) => `<a href="${url('images/' + image.name + '-1440.jpg')}" data-gallery-image>${photo(image)}<span class="image-arrow">${icon('zoom-in')}</span></a>`).join('')}</div>
      <dialog class="lightbox" data-lightbox aria-label="Project image"><button type="button" data-lightbox-close aria-label="Close gallery">${icon('x')}</button><div class="lightbox-stage"><button type="button" data-lightbox-prev aria-label="Previous image">${icon('chevron-left')}</button><img alt=""><button type="button" data-lightbox-next aria-label="Next image">${icon('chevron-right')}</button></div><p aria-live="polite" data-lightbox-count></p></dialog>
      </div></section>
      <section class="section wrap"><div class="section-head"><h2>Related <em>projects.</em></h2></div><div class="project-grid">${related.map(projectCard).join('')}</div></section>${cta()}`;
  }, project.image);
}

add('services/', 'Interior Design Services', 'Interior design services for homes, kitchens, workplaces and commercial spaces.', (view) => {
  const { intro, link, photo, cta } = view;
  return `${intro('Our services', 'Spaces we <em>design.</em>', 'Interior architecture and design for everyday life, work and gathering.')}
  <section class="wrap services-list" aria-label="Interior design services">${services.map((service) => `<article class="service-row" id="${serviceId(service.title)}" data-reveal>
    <div>${photo(service.photo)}</div><div><h2>${escape(service.title)}</h2><p>${escape(service.description)}</p>${link('contact/?project=' + encodeURIComponent(service.title), 'Enquire')}</div></article>`).join('')}</section>
  <div class="process-band">${processSection(view)}</div>${cta()}`;
});

add('journal/', 'Design Journal', 'Interior design ideas on materials, colour, small spaces and everyday living.', ({ intro, articleCard, cta }) => `
  ${intro('Journal', 'Notes on <em>living.</em>', 'Ideas on interiors, materials and making the most of the spaces we inhabit.')}
  <section class="section wrap listing" aria-label="Journal articles"><div class="article-grid">${articles.map(articleCard).join('')}</div></section>${cta()}`);

for (const article of articles) {
  add(articlePath(article), article.title, article.description, ({ intro, photo, link, cta }) => `
    ${intro(article.category, escape(article.title), article.description)}
    <div class="wrap feature-image">${photo(article.image, { eager: true, sizes: '100vw' })}</div>
    <article class="article-body section wrap">${article.sections.map(([heading, body]) => `<section><h2>${escape(heading)}</h2><p>${escape(body)}</p></section>`).join('')}${link('journal/', 'Back to the Journal')}</article>${cta()}`, article.image);
}

function field(label, name, settings = {}) {
  const { required, type = 'text', options, autocomplete } = settings;
  const requiredAttr = required ? ' required' : '';
  const control = options
    ? `<select name="${name}" id="${name}"${requiredAttr}><option value="">Choose an option</option>${options.map((option) => `<option>${escape(option)}</option>`).join('')}</select>`
    : `<input id="${name}" name="${name}" type="${type}" maxlength="150"${autocomplete ? ' autocomplete="' + autocomplete + '"' : ''}${requiredAttr}>`;
  return `<div class="field"><label for="${name}">${escape(label)}${required ? ' <span aria-hidden="true">*</span>' : ''}</label>${control}</div>`;
}

add('contact/', 'Start a Project', 'Tell Aarna Studio about your interior design project.', ({ intro, eyebrow, contactEmail }) => `
  ${intro('Project enquiries', 'Let’s create something<br><em>beautiful together.</em>', 'Have a space in mind? Tell us about your project.')}
  <section class="wrap contact-layout">
    <aside><p class="eyebrow studio-location">${icon('map-pin')} Studio</p><h2>${escape(studio.location)}</h2>${contactEmail}<p>Share your location, timeline and what you’d like to change about your space.</p></aside>
    <form method="post" data-enquiry data-endpoint="${escape(studio.contact.endpoint)}" data-whatsapp="${escape(studio.contact.whatsapp)}">
      <p class="form-note">Fields marked * are required.</p>
      ${studio.contact.endpoint || studio.contact.whatsapp ? '' : '<p class="form-note demo-note">Demo form. Live enquiry delivery is currently unavailable.</p>'}
      <div class="form-grid">
        ${field('Full Name', 'name', { required: true, autocomplete: 'name' })}
        ${field('Email Address', 'email', { required: true, type: 'email', autocomplete: 'email' })}
        ${field('Phone Number', 'phone', { required: true, type: 'tel', autocomplete: 'tel' })}
        ${field('Project Type', 'project', { required: true, options: services.map((service) => service.title) })}
        ${field('Property Type', 'property', { required: true, options: ['Villa', 'Apartment', 'Independent Home', 'Office', 'Commercial Property', 'Other'] })}
        ${field('Approximate Project Area', 'area')}
        ${field('Preferred Location', 'location', { required: true, autocomplete: 'address-level2' })}
        ${field('Estimated Budget', 'budget')}
        ${field('Project Start Timeline', 'timeline', { options: ['As soon as possible', 'Within 3 months', 'Within 6 months', 'More than 6 months', 'Flexible'] })}
        <div class="field full"><label for="message">Message <span aria-hidden="true">*</span></label><textarea id="message" name="message" rows="5" maxlength="2500" required></textarea></div>
      </div><div class="form-actions"><button class="button button-dark" type="submit" disabled>${!studio.contact.endpoint && studio.contact.whatsapp ? 'Continue to WhatsApp' : studio.contact.endpoint ? 'Send Enquiry' : 'Validate Enquiry'} ${icon(studio.contact.endpoint ? 'send' : 'arrow-up-right')}</button>
      ${studio.contact.whatsapp && studio.contact.endpoint ? `<button class="text-link" type="button" data-whatsapp-button>Continue on WhatsApp ${icon('arrow-up-right')}</button>` : ''}</div>
      <p class="form-status" role="status" data-form-status></p><noscript><p>Enable JavaScript to use the enquiry form.</p></noscript>
    </form>
  </section>`);

for (const asset of assets) {
  if (!(await stat(join(root, 'public', asset))).size) throw new Error('Empty image ' + asset);
}
await mkdir(dist, { recursive: true });
await cp(join(root, 'public'), dist, { recursive: true });
// Remove stale generated routes while preserving the output directory.
async function removeStaleRoutes(folder, segments = []) {
  for (const entry of await readdir(folder, { withFileTypes: true })) {
    if (entry.isDirectory()) await removeStaleRoutes(join(folder, entry.name), [...segments, entry.name]);
    if (entry.isFile() && entry.name === 'index.html' && !pages.has(segments.length ? segments.join('/') + '/' : '')) {
      await unlink(join(folder, entry.name));
    }
  }
}
await removeStaleRoutes(dist);
for (const [route, html] of pages) {
  const directory = join(dist, route);
  await mkdir(directory, { recursive: true });
  await writeFile(join(directory, 'index.html'), html);
}
console.log('Built ' + pages.size + ' pages and verified ' + assets.size + ' image variants in dist/.');
