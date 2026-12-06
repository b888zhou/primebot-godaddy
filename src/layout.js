const origin = (process.env.PUBLIC_ORIGIN || "https://www.primebot.com.au").replace(/\/$/, "");

function icon(name, className = "") {
  const paths = {
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    chevron: '<path d="m8 10 4 4 4-4"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    pin: '<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
    shield: '<path d="M12 3 4 6v5c0 5 3.5 8.5 8 10 4.5-1.5 8-5 8-10V6l-8-3Z"/><path d="m8.5 12 2.2 2.2 4.8-5"/>',
    tool: '<path d="M14.7 6.3a4 4 0 0 0-5-5L12 3.6 9.6 6 7.3 3.7a4 4 0 0 0 5 5L4 17a2.1 2.1 0 0 0 3 3l7.7-8.3a4 4 0 0 0 5-5L17.4 9 15 6.6l2.3-2.3a4 4 0 0 0-2.6 2Z"/>',
    book: '<path d="M4 4h6a3 3 0 0 1 3 3v13a3 3 0 0 0-3-3H4V4ZM20 4h-4a3 3 0 0 0-3 3v13a3 3 0 0 1 3-3h4V4Z"/>',
    chat: '<path d="M21 12a8 8 0 0 1-8 8H5l-3 2 1-5a9 9 0 1 1 18-5Z"/><path d="M8 12h.01M12 12h.01M16 12h.01"/>',
    code: '<path d="m8 9-4 3 4 3M16 9l4 3-4 3M14 5l-4 14"/>',
    spark: '<path d="m12 3 1.6 5.4L19 10l-5.4 1.6L12 17l-1.6-5.4L5 10l5.4-1.6L12 3ZM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    download: '<path d="M12 3v12m-5-5 5 5 5-5M4 20h16"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    external: '<path d="M14 4h6v6M20 4l-9 9M18 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6"/>'
  };
  return `<svg class="icon ${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.arrow}</svg>`;
}

function navLink(href, label, path) {
  const current = path === href || (href !== "/" && path.startsWith(`${href}/`));
  return `<a href="${href}"${current ? ' class="active" aria-current="page"' : ""}>${label}</a>`;
}

function header(path) {
  return `<a class="skip-link" href="#main">Skip to main content</a>
  <header class="site-header" data-header>
    <div class="nav-wrap container-wide">
      <a class="wordmark" href="/" aria-label="PrimeBot Australia home">PrimeBot<span>AUSTRALIA</span></a>
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="Open navigation" data-nav-toggle>${icon("menu", "menu-open")}${icon("close", "menu-close")}</button>
      <nav class="site-nav" id="site-nav" aria-label="Main navigation" data-nav>
        <div class="nav-products">
          <button class="nav-dropdown-toggle" type="button" aria-expanded="false" aria-controls="products-menu" data-products-toggle>Robots ${icon("chevron")}</button>
          <div class="products-menu" id="products-menu" data-products-menu>
            <a href="/q1"><span class="menu-kicker">HUMANOID ROBOT</span><strong>PrimeBot Q1</strong><small>Create, learn and interact</small>${icon("arrow")}</a>
            <a href="/t1"><span class="menu-kicker">TRANSFORMABLE ROBOT</span><strong>PrimeBot T1</strong><small>Two forms. More ways to explore.</small>${icon("arrow")}</a>
            <a class="menu-compare" href="/compare">Compare Q1 and T1 ${icon("arrow")}</a>
          </div>
        </div>
        ${navLink("/primeflow", "PrimeFLOW", path)}
        ${navLink("/support", "Support", path)}
        ${navLink("/about", "About", path)}
        <a class="button button-small nav-cta" href="/contact">Talk to our team ${icon("arrow")}</a>
      </nav>
    </div>
  </header>`;
}

function footer() {
  return `<footer class="site-footer">
    <div class="container footer-intro">
      <div><span class="eyebrow eyebrow-light">PRIMEBOT AUSTRALIA</span><h2>Let’s make robotics<br>feel personal.</h2></div>
      <a class="button button-light" href="/contact">Start a conversation ${icon("arrow")}</a>
    </div>
    <div class="container footer-grid">
      <div class="footer-brand">
        <a class="wordmark wordmark-light" href="/">PrimeBot<span>AUSTRALIA</span></a>
        <p>Personal robots for creativity, learning and everyday exploration.</p>
        <a href="mailto:service@primebot.com.au">${icon("mail")} service@primebot.com.au</a>
        <p class="footer-address">${icon("pin")} 1297A Nepean Hwy,<br>Cheltenham VIC, Australia<br><small>Visits by appointment</small></p>
      </div>
      <div><h3>Robots</h3><a href="/q1">PrimeBot Q1</a><a href="/t1">PrimeBot T1</a><a href="/compare">Compare robots</a><a href="/primeflow">PrimeFLOW</a></div>
      <div><h3>Help & support</h3><a href="/support">Support centre</a><a href="/support/warranty">Warranty & ACL</a><a href="/support/downloads">Manuals & downloads</a><a href="/support/faq">FAQs</a><a href="/contact">Contact support</a></div>
      <div><h3>Company & legal</h3><a href="/about">About PrimeBot</a><a href="/contact#visit">Visit us</a><a href="/privacy">Privacy policy</a><a href="/terms">Website terms</a><a href="/accessibility">Accessibility</a></div>
    </div>
    <div class="container footer-bottom"><p>© 2023–2026 PrimeBot. All rights reserved.</p><p>Australian English <span aria-hidden="true">·</span> Australia</p></div>
  </footer>`;
}

function organisationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "PrimeBot Australia",
    url: `${origin}/`,
    logo: `${origin}/favicon.svg`,
    email: "service@primebot.com.au",
    address: {
      "@type": "PostalAddress",
      streetAddress: "1297A Nepean Hwy",
      addressLocality: "Cheltenham",
      addressRegion: "VIC",
      addressCountry: "AU"
    }
  };
}

function renderLayout({ title, description, path, content, schema, bodyClass = "", robots = "index,follow,max-image-preview:large" }) {
  const fullTitle = title === "PrimeBot Australia" ? title : `${title} | PrimeBot Australia`;
  const canonical = `${origin}${path === "/" ? "/" : path}`;
  const schemas = [organisationSchema(), ...(schema ? [schema] : [])];
  return `<!doctype html>
<html lang="en-AU">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${fullTitle}</title>
  <meta name="description" content="${description}">
  <meta name="theme-color" content="#f4f5f7">
  <meta name="robots" content="${robots}">
  <link rel="canonical" href="${canonical}">
  <link rel="alternate" hreflang="en-AU" href="${canonical}">
  <link rel="alternate" hreflang="x-default" href="${canonical}">
  <meta property="og:locale" content="en_AU">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="PrimeBot Australia">
  <meta property="og:title" content="${fullTitle}">
  <meta property="og:description" content="${description}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${origin}/images/q1-hero.jpg">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  ${["/", "/q1", "/t1"].includes(path) ? `<link rel="preload" href="/images/${path === "/t1" ? "t1" : "q1"}-hero.jpg" as="image" fetchpriority="high">` : ""}
  <link rel="stylesheet" href="/styles.css">
  <script type="application/ld+json">${JSON.stringify(schemas).replace(/</g, "\\u003c")}</script>
  <script src="/app.js" defer></script>
</head>
<body class="${bodyClass}">
  ${header(path)}
  <main id="main">${content}</main>
  ${footer()}
  <div class="toast" role="status" aria-live="polite" data-toast></div>
</body>
</html>`;
}

module.exports = { icon, renderLayout, origin };
