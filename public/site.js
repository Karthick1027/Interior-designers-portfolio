const header = document.querySelector('[data-header]');
const hero = document.querySelector('.hero');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const wide = window.matchMedia('(min-width: 901px)');
let scrollFrame = 0;

function updateScroll() {
  header.classList.toggle('scrolled', window.scrollY > 35);
  if (hero && window.scrollY <= hero.offsetHeight) {
    const shift = !reduceMotion.matches && wide.matches ? Math.min(45, window.scrollY * 0.09) : 0;
    hero.style.setProperty('--hero-shift', shift + 'px');
  }
  scrollFrame = 0;
}

window.addEventListener('scroll', () => {
  if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScroll);
}, { passive: true });
reduceMotion.addEventListener('change', updateScroll);
wide.addEventListener('change', updateScroll);
updateScroll();

const menu = document.querySelector('[data-menu]');
const menuOpen = document.querySelector('[data-menu-open]');
menuOpen.addEventListener('click', () => {
  menu.showModal();
  menuOpen.setAttribute('aria-expanded', 'true');
});
menu.querySelector('[data-menu-close]').addEventListener('click', () => menu.close());
menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => menu.close()));
menu.addEventListener('close', () => {
  menuOpen.setAttribute('aria-expanded', 'false');
  if (!wide.matches) menuOpen.focus({ preventScroll: true });
});
wide.addEventListener('change', () => {
  if (wide.matches && menu.open) menu.close();
});

if ('IntersectionObserver' in window && !reduceMotion.matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.remove('pending');
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: 0.05 });

  document.querySelectorAll('[data-reveal]').forEach((element) => {
    if (element.getBoundingClientRect().top > window.innerHeight) {
      element.classList.add('pending');
      observer.observe(element);
      element.addEventListener('focusin', () => element.classList.remove('pending'), { once: true });
    }
  });
}

const portfolio = document.querySelector('[data-projects]');
if (portfolio) {
  const filters = Array.from(portfolio.querySelectorAll('[data-filter]'));
  const cards = portfolio.querySelectorAll('[data-categories]');
  const count = portfolio.querySelector('[data-project-count]');
  filters.forEach((filter) => filter.addEventListener('click', () => {
    filters.forEach((button) => button.setAttribute('aria-pressed', String(button === filter)));
    let visible = 0;
    cards.forEach((card) => {
      card.hidden = filter !== filters[0] && !card.dataset.categories.split('|').includes(filter.dataset.filter);
      if (!card.hidden) visible += 1;
    });
    count.textContent = visible + (visible === 1 ? ' project shown' : ' projects shown');
  }));
}

const gallery = document.querySelector('[data-gallery]');
if (gallery) {
  const dialog = document.querySelector('[data-lightbox]');
  const slides = Array.from(gallery.querySelectorAll('[data-gallery-image]'));
  const image = dialog.querySelector('img');
  const count = dialog.querySelector('[data-lightbox-count]');
  const closeButton = dialog.querySelector('[data-lightbox-close]');
  let current = 0;
  let opener;

  function showImage(index) {
    current = (index + slides.length) % slides.length;
    image.alt = slides[current].querySelector('img').alt;
    image.src = slides[current].href;
    count.textContent = (current + 1) + ' / ' + slides.length;
  }

  slides.forEach((slide, index) => slide.addEventListener('click', (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    opener = slide;
    showImage(index);
    dialog.showModal();
    closeButton.focus();
  }));
  closeButton.addEventListener('click', () => dialog.close());
  dialog.querySelector('[data-lightbox-prev]').addEventListener('click', () => showImage(current - 1));
  dialog.querySelector('[data-lightbox-next]').addEventListener('click', () => showImage(current + 1));
  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') showImage(current - 1);
    if (event.key === 'ArrowRight') showImage(current + 1);
  });
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) {
      const bounds = dialog.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
    }
  });
  dialog.addEventListener('close', () => opener?.focus({ preventScroll: true }));
}

const testimonials = document.querySelector('[data-testimonials]');
if (testimonials) {
  const quotes = testimonials.querySelectorAll('[data-quote]');
  const count = testimonials.querySelector('[data-quote-count]');
  let visible = 0;
  function showQuote(offset) {
    quotes[visible].hidden = true;
    visible = (visible + offset + quotes.length) % quotes.length;
    quotes[visible].hidden = false;
    count.textContent = (visible + 1) + ' / ' + quotes.length;
  }
  testimonials.querySelector('[data-quote-prev]').addEventListener('click', () => showQuote(-1));
  testimonials.querySelector('[data-quote-next]').addEventListener('click', () => showQuote(1));
}

const form = document.querySelector('[data-enquiry]');
if (form) {
  const { endpoint } = form.dataset;
  const whatsapp = form.dataset.whatsapp.replace(/\D/g, '');
  const status = form.querySelector('[data-form-status]');
  const submit = form.querySelector('[type="submit"]');
  const fallback = form.querySelector('[data-whatsapp-button]');
  const controls = form.elements;
  const project = new URLSearchParams(location.search).get('project');
  let pending = false;
  let delivered;

  if (Array.from(controls.project.options).some((option) => option.value === project)) controls.project.value = project;
  form.addEventListener('input', (event) => event.target.setCustomValidity?.(''));

  function enquiryData() {
    const phone = controls.phone.value.trim();
    const digits = phone.replace(/\D/g, '');
    controls.phone.setCustomValidity(phone === '' || (/^\+?[0-9 ().-]+$/.test(phone) && digits.length >= 7 && digits.length <= 15)
      ? '' : 'Enter a phone number with 7 to 15 digits.');
    for (const input of [controls.name, controls.location, controls.message]) {
      input.setCustomValidity(input.value && !input.value.trim() ? 'Please enter a value.' : '');
    }
    if (!form.reportValidity()) return null;
    return Object.fromEntries(Array.from(new FormData(form), ([key, value]) => [key, value.trim()]));
  }

  function openWhatsApp(data) {
    const labels = {
      name: 'Name', email: 'Email', phone: 'Phone', project: 'Project type',
      property: 'Property type', area: 'Approximate area', location: 'Location',
      budget: 'Budget', timeline: 'Timeline', message: 'Message'
    };
    const message = Object.entries(labels).filter(([key]) => data[key])
      .map(([key, label]) => label + ': ' + data[key]).join('\n');
    const url = new URL('https://wa.me/' + whatsapp);
    url.searchParams.set('text', 'Hello, I would like to enquire about an interior design project.\n\n' + message);
    status.textContent = 'Opening WhatsApp. Send the prepared message there to complete your enquiry.';
    const link = document.createElement('a');
    link.href = url.href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.click();
  }

  fallback?.addEventListener('click', () => {
    if (pending) return;
    const data = enquiryData();
    if (data) openWhatsApp(data);
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (pending) return;
    const data = enquiryData();
    if (!data) return;
    if (!endpoint) {
      if (whatsapp) openWhatsApp(data);
      else status.textContent = 'Your details passed validation. Enquiry delivery is unavailable in this demo.';
      return;
    }
    const payload = JSON.stringify(data);
    if (payload === delivered) {
      status.textContent = 'These project details have already been sent.';
      return;
    }

    pending = true;
    submit.disabled = true;
    if (fallback) fallback.disabled = true;
    form.setAttribute('aria-busy', 'true');
    status.textContent = 'Sending your enquiry…';
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: payload,
        signal: AbortSignal.timeout(15000)
      });
      if (!response.ok) throw new Error('Enquiry delivery failed');
      delivered = payload;
      status.textContent = 'Your enquiry has been sent. Thank you for sharing your project.';
    } catch {
      status.textContent = fallback
        ? 'We couldn’t confirm delivery. Try again or continue on WhatsApp.'
        : 'We couldn’t confirm delivery. Check your connection and try again.';
    } finally {
      pending = false;
      submit.disabled = false;
      if (fallback) fallback.disabled = false;
      form.removeAttribute('aria-busy');
    }
  });
  submit.disabled = false;
}
