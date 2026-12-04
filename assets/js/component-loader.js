const COMPONENTS = [
  { name: 'header', script: 'header', root: '#header-root', html: 'components/header/component.html' },
  { name: 'navbar', script: 'navbar', root: '#navbar-root', html: 'components/navbar/component.html' },
  { name: 'hero-banner', script: 'banner', root: '#hero-banner-root', html: 'components/hero-banner/component.html' },
  { name: 'categories', script: 'categories', root: '#categories-root', html: 'components/categories/component.html' },
  { name: 'brands', script: 'brands', root: '#brands-root', html: 'components/brands/component.html' },
  { name: 'products', script: 'products', root: '#products-root', html: 'components/products/component.html' },
  { name: 'hero', script: 'home', root: '#hero-root', html: 'components/hero/component.html' },
  { name: 'customer-reviews', script: 'reviews', root: '#customer-reviews-root', html: 'components/customer-reviews/component.html' },
  { name: 'faq', script: 'faq', root: '#faq-root', html: 'components/faq/component.html' },
  { name: 'seo-content', script: 'seo-content', root: '#seo-content-root', html: 'components/seo-content/component.html' },
  { name: 'newsletter', script: 'newsletter', root: '#newsletter-root', html: 'components/newsletter/component.html' },
  { name: 'footer', script: 'footer', root: '#footer-root', html: 'components/footer/component.html' }
];

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src;
    script.onload = resolve;
    script.onerror = reject;
    document.body.append(script);
  });
}

async function loadComponentMarkup(component) {
  const response = await fetch(component.html);
  if (!response.ok) {
    throw new Error(`Unable to load ${component.html}: ${response.status}`);
  }
  const markup = await response.text();
  document.querySelector(component.root).innerHTML = markup;
}

async function initializeComponents() {
  try {
    await loadScript('assets/js/common.js');

    const activeComponents = COMPONENTS.filter((component) =>
      document.querySelector(component.root)
    );

    for (const component of activeComponents) {
      await loadComponentMarkup(component);
    }

    for (const component of activeComponents) {
      await loadScript(`assets/js/${component.script}.js`);
    }
    window.phonosellComponentsReady = true;
    window.dispatchEvent(new Event('phonosell:components-ready'));
  } catch (error) {
    console.error(error);
  }
}

initializeComponents();
