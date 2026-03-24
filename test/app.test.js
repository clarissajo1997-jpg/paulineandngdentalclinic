import { describe, it, expect, beforeAll } from 'vitest';
import { readFileSync } from 'fs';
import { resolve } from 'path';

const html = readFileSync(resolve(__dirname, '..', 'index.html'), 'utf-8');

function loadDocument() {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  return doc;
}

describe('Pauline and Ng Dental Clinic – index.html', () => {
  let doc;

  beforeAll(() => {
    doc = loadDocument();
  });

  // ── Meta & Head ──────────────────────────────────────────────
  describe('Head / meta', () => {
    it('has a title containing the clinic name', () => {
      const title = doc.querySelector('title');
      expect(title).not.toBeNull();
      expect(title.textContent).toContain('Pauline and Ng Dental Clinic');
    });

    it('has a meta description', () => {
      const meta = doc.querySelector('meta[name="description"]');
      expect(meta).not.toBeNull();
      expect(meta.getAttribute('content').length).toBeGreaterThan(20);
    });

    it('has a viewport meta tag', () => {
      const meta = doc.querySelector('meta[name="viewport"]');
      expect(meta).not.toBeNull();
    });

    it('sets charset to utf-8', () => {
      const meta = doc.querySelector('meta[charset]');
      expect(meta).not.toBeNull();
      expect(meta.getAttribute('charset').toLowerCase()).toBe('utf-8');
    });
  });

  // ── Header / Navigation ──────────────────────────────────────
  describe('Header & Navigation', () => {
    it('contains a sticky header', () => {
      const header = doc.querySelector('header');
      expect(header).not.toBeNull();
    });

    it('has a brand logo image', () => {
      const img = doc.querySelector('.brand img');
      expect(img).not.toBeNull();
      expect(img.getAttribute('src')).toBe('logo.png');
    });

    it('has navigation links to key sections', () => {
      const navLinks = doc.querySelectorAll('nav a');
      const hrefs = Array.from(navLinks).map((a) => a.getAttribute('href'));
      expect(hrefs).toContain('#services');
      expect(hrefs).toContain('#pricing');
      expect(hrefs).toContain('#appointment');
      expect(hrefs).toContain('#address');
    });

    it('has a WhatsApp call-to-action button in the header', () => {
      const headerBtn = doc.querySelector('header .btn-primary');
      expect(headerBtn).not.toBeNull();
      expect(headerBtn.getAttribute('href')).toContain('wa.me/60163403382');
    });
  });

  // ── Hero Section ─────────────────────────────────────────────
  describe('Hero section', () => {
    it('has an h1 heading', () => {
      const h1 = doc.querySelector('h1');
      expect(h1).not.toBeNull();
      expect(h1.textContent.length).toBeGreaterThan(10);
    });

    it('shows the opening hours', () => {
      const note = doc.querySelector('.hero .note');
      expect(note).not.toBeNull();
      expect(note.textContent).toContain('9AM');
      expect(note.textContent).toContain('6PM');
    });

    it('has a "Book on WhatsApp" button', () => {
      const heroButtons = doc.querySelectorAll('.hero .btn');
      const bookBtn = Array.from(heroButtons).find((b) =>
        b.textContent.includes('Book on WhatsApp')
      );
      expect(bookBtn).not.toBeNull();
      expect(bookBtn.getAttribute('href')).toContain('wa.me/60163403382');
    });
  });

  // ── Services Section ─────────────────────────────────────────
  describe('Services section', () => {
    it('has a #services section', () => {
      const section = doc.querySelector('#services');
      expect(section).not.toBeNull();
    });

    it('lists expected dental services', () => {
      const cards = doc.querySelectorAll('#services .service');
      const headings = Array.from(cards).map(
        (c) => c.querySelector('h4')?.textContent
      );
      expect(headings).toContain('Teeth Scaling');
      expect(headings).toContain('Dental Filling');
      expect(headings).toContain('Teeth Whitening');
      expect(headings).toContain('Dental Crown');
      expect(headings).toContain('Dental Implant');
      expect(headings).toContain('Braces');
    });

    it('shows service images with src attributes', () => {
      const imgs = doc.querySelectorAll('#services .service .img');
      expect(imgs.length).toBeGreaterThanOrEqual(6);
      Array.from(imgs).forEach((img) => {
        expect(img.getAttribute('src')).toMatch(/^images\//);
      });
    });

    it('displays pricing tags for services', () => {
      const tags = doc.querySelectorAll('#services .tag');
      expect(tags.length).toBeGreaterThanOrEqual(6);
    });
  });

  // ── Pricing Section ──────────────────────────────────────────
  describe('Pricing section', () => {
    it('has a #pricing section', () => {
      const section = doc.querySelector('#pricing');
      expect(section).not.toBeNull();
    });

    it('lists key treatment prices', () => {
      const pricingSection = doc.querySelector('#pricing');
      const text = pricingSection.textContent;
      expect(text).toContain('Teeth Scaling');
      expect(text).toContain('Dental Filling');
      expect(text).toContain('Dental Crown');
      expect(text).toContain('Dental Implant');
      expect(text).toContain('Braces');
    });

    it('shows whitening prices in the pricing section', () => {
      const pricingSection = doc.querySelector('#pricing');
      const text = pricingSection.textContent;
      expect(text).toContain('RM400');
      expect(text).toContain('RM1000');
    });
  });

  // ── Appointment Form ─────────────────────────────────────────
  describe('Appointment form', () => {
    it('has an #appointment section', () => {
      const section = doc.querySelector('#appointment');
      expect(section).not.toBeNull();
    });

    it('contains a form with id apptForm', () => {
      const form = doc.querySelector('#apptForm');
      expect(form).not.toBeNull();
    });

    it('has required input fields: name, date, time, service', () => {
      const nameInput = doc.querySelector('#apptForm input[name="name"]');
      const dateInput = doc.querySelector('#apptForm input[name="date"]');
      const timeSelect = doc.querySelector('#apptForm select[name="time"]');
      const serviceSelect = doc.querySelector(
        '#apptForm select[name="service"]'
      );

      expect(nameInput).not.toBeNull();
      expect(dateInput).not.toBeNull();
      expect(timeSelect).not.toBeNull();
      expect(serviceSelect).not.toBeNull();

      expect(nameInput.hasAttribute('required')).toBe(true);
      expect(dateInput.hasAttribute('required')).toBe(true);
      expect(timeSelect.hasAttribute('required')).toBe(true);
      expect(serviceSelect.hasAttribute('required')).toBe(true);
    });

    it('has an optional message textarea', () => {
      const textarea = doc.querySelector('#apptForm textarea[name="msg"]');
      expect(textarea).not.toBeNull();
      expect(textarea.hasAttribute('required')).toBe(false);
    });

    it('provides time slot options from 9 AM to 5 PM', () => {
      const options = doc.querySelectorAll(
        '#apptForm select[name="time"] option'
      );
      const values = Array.from(options).map((o) => o.textContent.trim());
      expect(values).toContain('9:00 AM');
      expect(values).toContain('12:00 PM');
      expect(values).toContain('5:00 PM');
    });

    it('lists treatment options in the service dropdown', () => {
      const options = doc.querySelectorAll(
        '#apptForm select[name="service"] option'
      );
      const values = Array.from(options).map((o) => o.textContent.trim());
      expect(values).toContain('Check-up & Consultation');
      expect(values).toContain('Teeth Scaling');
      expect(values).toContain('Dental Filling');
      expect(values).toContain('Braces');
    });

    it('has a submit button', () => {
      const btn = doc.querySelector('#apptForm button[type="submit"]');
      expect(btn).not.toBeNull();
      expect(btn.textContent).toContain('WhatsApp');
    });
  });

  // ── Address Section ──────────────────────────────────────────
  describe('Address section', () => {
    it('has an #address section', () => {
      const section = doc.querySelector('#address');
      expect(section).not.toBeNull();
    });

    it('displays the clinic address', () => {
      const section = doc.querySelector('#address');
      const text = section.textContent;
      expect(text).toContain('REGALIA BUSINESS CENTRE');
      expect(text).toContain('47620');
    });
  });

  // ── Contact / Booking Section ────────────────────────────────
  describe('Contact section', () => {
    it('has a #contact section', () => {
      const section = doc.querySelector('#contact');
      expect(section).not.toBeNull();
    });

    it('shows the WhatsApp number', () => {
      const section = doc.querySelector('#contact');
      expect(section.textContent).toContain('016-340 3382');
    });

    it('has a WhatsApp booking link', () => {
      const link = doc.querySelector('#contact .btn-primary');
      expect(link).not.toBeNull();
      expect(link.getAttribute('href')).toContain('wa.me/60163403382');
    });
  });

  // ── Floating WhatsApp Button ─────────────────────────────────
  describe('Floating WhatsApp button', () => {
    it('exists and links to the correct WhatsApp number', () => {
      const floatingBtn = doc.querySelector('.floating-wa');
      expect(floatingBtn).not.toBeNull();
      expect(floatingBtn.getAttribute('href')).toContain('wa.me/60163403382');
    });

    it('has an aria-label for accessibility', () => {
      const floatingBtn = doc.querySelector('.floating-wa');
      expect(floatingBtn.getAttribute('aria-label')).toBeTruthy();
    });
  });

  // ── Footer ───────────────────────────────────────────────────
  describe('Footer', () => {
    it('contains a copyright notice', () => {
      const footer = doc.querySelector('footer');
      expect(footer).not.toBeNull();
      expect(footer.textContent).toContain('Pauline and Ng Dental Clinic');
    });

    it('has a year placeholder element', () => {
      const yearSpan = doc.querySelector('#year');
      expect(yearSpan).not.toBeNull();
    });
  });

  // ── Accessibility & Structure ────────────────────────────────
  describe('Accessibility & structure', () => {
    it('uses semantic HTML with header, main, and footer', () => {
      expect(doc.querySelector('header')).not.toBeNull();
      expect(doc.querySelector('main')).not.toBeNull();
      expect(doc.querySelector('footer')).not.toBeNull();
    });

    it('all external links have rel="noopener"', () => {
      const externalLinks = doc.querySelectorAll('a[target="_blank"]');
      expect(externalLinks.length).toBeGreaterThan(0);
      Array.from(externalLinks).forEach((link) => {
        expect(link.getAttribute('rel')).toContain('noopener');
      });
    });

    it('service images have alt attributes', () => {
      const imgs = doc.querySelectorAll('#services .img');
      Array.from(imgs).forEach((img) => {
        expect(img.hasAttribute('alt')).toBe(true);
      });
    });
  });
});
