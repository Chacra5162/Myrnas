// Styles
import './styles/variables.css';
import './styles/reset.css';
import './styles/utilities.css';
import './styles/animations.css';
import './styles/announcement.css';
import './styles/nav.css';
import './styles/hero.css';
import './styles/about.css';
import './styles/shop.css';
import './styles/brands.css';
import './styles/gallery.css';
import './styles/lightbox.css';
import './styles/testimonials.css';
import './styles/location.css';
import './styles/faq.css';
import './styles/contact.css';
import './styles/newsletter.css';
import './styles/footer.css';
import './styles/back-to-top.css';
import './styles/print.css';

// Modules
import { initNav } from './js/nav.js';
import { initReveal } from './js/reveal.js';
import { initLightbox } from './js/lightbox.js';
import { initBackToTop } from './js/back-to-top.js';
import { initAnnouncement } from './js/announcement.js';
import { initContactForm } from './js/contact-form.js';
import { initNewsletter } from './js/newsletter.js';

initNav();
initReveal();
initLightbox();
initBackToTop();
initAnnouncement();
initContactForm();
initNewsletter();
