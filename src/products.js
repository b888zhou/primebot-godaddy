const { icon, origin } = require("./layout");

const products = {
  q1: {
    name: "PrimeBot Q1",
    shortName: "Q1",
    eyebrow: "YOUR PERSONAL HUMANOID ROBOT",
    tagline: "A little robot.\nA world of possibilities.",
    description: "Meet Q1, the compact humanoid robot designed for hands-on creativity, interactive learning and everyday discovery. Make it yours with PrimeFLOW.",
    cardDescription: "An 88 cm humanoid companion for creative play, learning and development.",
    hero: "/images/q1-hero.jpg",
    card: "/images/q1-card.jpg",
    stats: [["88 cm", "Compact height"], ["22", "Degrees of freedom"], ["Up to 3 hrs", "Typical battery life*"]],
    features: [
      { icon: "chat", title: "Conversation that feels natural", text: "Voice interaction, an expressive display and a ring microphone help Q1 respond to the people around it. Feature availability depends on the selected edition, software and network connection." },
      { icon: "spark", title: "Made by you, for you", text: "Use PrimeFLOW to explore appearance, personality and motion customisation. Q1 Explorer Edition also supports SDK/HDK development and PrimeToolkit for creating and sharing skills." },
      { icon: "user", title: "Ready to join in", text: "Human body tracking, voice interaction and obstacle-aware movement support interactive experiences at home, in education and in development projects." }
    ],
    specs: [
      ["Height", "88 cm", "88 cm"],
      ["Weight, including battery", "Approximately 16 kg", "Approximately 16 kg"],
      ["Degrees of freedom", "22: 4 per arm, 6 per leg and 2 at the waist", "22: 4 per arm, 6 per leg and 2 at the waist"],
      ["Maximum walking speed", "1 m/s", "1 m/s"],
      ["Battery", "215 Wh rechargeable lithium-ion battery", "215 Wh rechargeable lithium-ion battery"],
      ["Typical battery life*", "Up to 3 hours", "Up to 3 hours"],
      ["Charging", "Up to 1.5 hours at room temperature; direct charging or battery swap", "Up to 1.5 hours at room temperature; direct charging or battery swap"],
      ["Camera", "Monocular camera", "Monocular camera"],
      ["Audio", "Ring microphone and speaker", "Ring microphone and speaker"],
      ["Connectivity", "Wi-Fi and Bluetooth", "Wi-Fi and Bluetooth"],
      ["Expansion ports", "Not included", "USB Type-A × 1, USB Type-C × 1, RJ45 × 1 and 12 V/5 A power port"],
      ["SDK/HDK and PrimeToolkit", "Not included", "Included"]
    ],
    editions: ["Q1", "Q1 Explorer Edition"]
  },
  t1: {
    name: "PrimeBot T1",
    shortName: "T1",
    eyebrow: "THE TRANSFORMABLE PERSONAL ROBOT",
    tagline: "Two forms.\nEndless ways to explore.",
    description: "T1 moves between humanoid and quadruped forms to adapt to different activities and terrain. Create, capture and explore with a robot designed to move with you.",
    cardDescription: "A transformable personal robot that switches between humanoid and quadruped forms.",
    hero: "/images/t1-hero.jpg",
    card: "/images/t1-card.jpg",
    stats: [["2", "Adaptable forms"], ["Up to 3 m/s", "Quadruped speed*"], ["Up to 3 kg", "Payload*"]],
    features: [
      { icon: "spark", title: "Changes to suit the moment", text: "Move between humanoid and quadruped configurations. Four-legged and wheeled movement options support different environments, subject to the operating conditions in the user manual." },
      { icon: "user", title: "Follows your lead", text: "Voice commands, face recognition and human body tracking support person-following experiences. Always supervise the robot and maintain a clear operating area." },
      { icon: "code", title: "A platform for your ideas", text: "T1 Pro adds binocular and fisheye cameras, additional depth sensing and an Orin Nano controller for more advanced development and perception projects." }
    ],
    specs: [
      ["Height", "100 cm", "100 cm"],
      ["Weight, including battery", "Approximately 16.3 kg", "Approximately 16.8 kg"],
      ["Payload", "Up to 3 kg", "Up to 3 kg"],
      ["Maximum quadruped speed*", "3 m/s", "3 m/s"],
      ["Maximum wheeled speed*", "2.5 m/s", "2.5 m/s"],
      ["Audio", "Six-microphone array and speaker", "Six-microphone array and speaker"],
      ["Touch sensors", "2", "2"],
      ["ToF depth sensors", "2", "5"],
      ["Cameras", "Monocular camera", "Binocular camera and two fisheye cameras"],
      ["Controller", "8-core processor", "8-core processor and Orin Nano"],
      ["Connectivity", "Wi-Fi, Bluetooth and cellular network", "Wi-Fi, Bluetooth and cellular network"],
      ["Storage expansion", "MicroSD card slot", "MicroSD card slot"]
    ],
    editions: ["T1", "T1 Pro"]
  }
};

function productSchema(product) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: `${origin}${product.hero}`,
    description: product.description,
    brand: { "@type": "Brand", name: "PrimeBot" },
    url: `${origin}/${product.shortName.toLowerCase()}`
  };
}

function productPage(key) {
  const product = products[key];
  const other = key === "q1" ? products.t1 : products.q1;
  const content = `<section class="product-hero product-hero-${key}">
    <img src="${product.hero}" alt="${product.name} personal robot" width="1920" height="1080" fetchpriority="high">
    <div class="container product-hero-content"><span class="eyebrow">${product.eyebrow}</span><h1>${product.tagline.replace("\n", "<br> ")}</h1><p>${product.description}</p><div class="button-row"><a class="button" href="/contact?product=${key.toUpperCase()}">Register your interest ${icon("arrow")}</a><a class="text-link" href="#specs">View specifications ${icon("arrow")}</a></div></div>
    <div class="product-model">${product.name}</div>
  </section>
  <section class="stat-strip"><div class="container stats-grid">${product.stats.map(([value, label]) => `<div><strong>${value}</strong><span>${label}</span></div>`).join("")}</div></section>
  <section class="section"><div class="container"><div class="section-heading"><span class="eyebrow">MEET ${product.shortName}</span><h2>Technology that moves<br>at your pace.</h2></div><div class="feature-grid">${product.features.map((feature, index) => `<article class="feature-card"><span class="feature-number">0${index + 1}</span>${icon(feature.icon)}<h3>${feature.title}</h3><p>${feature.text}</p></article>`).join("")}</div></div></section>
  <section class="section primeflow-callout"><div class="container split-feature"><div><span class="eyebrow">PRIMEFLOW</span><h2>Your robot should feel like your robot.</h2><p>Explore creative tools for appearance, personality and motion. Available functions vary by model, edition, software version and region.</p><a class="text-link" href="/primeflow">Discover PrimeFLOW ${icon("arrow")}</a></div><div class="primeflow-visual" aria-hidden="true"><span>Prime<span>FLOW</span></span><div class="orbit orbit-one"></div><div class="orbit orbit-two"></div><i></i></div></div></section>
  <section class="section specs-section" id="specs"><div class="container"><div class="section-heading"><span class="eyebrow">TECHNICAL SPECIFICATIONS</span><h2>Compare ${product.shortName} editions.</h2><p>Specifications are based on the manufacturer’s published product information. Australian model availability, included accessories and supported services will be confirmed with your quotation.</p></div><div class="table-scroll" tabindex="0" role="region" aria-label="${product.name} technical specifications"><table class="spec-table"><thead><tr><th scope="col">Specification</th>${product.editions.map(edition => `<th scope="col">${edition}</th>`).join("")}</tr></thead><tbody>${product.specs.map(row => `<tr>${row.map((cell, index) => index === 0 ? `<th scope="row">${cell}</th>` : `<td>${cell}</td>`).join("")}</tr>`).join("")}</tbody></table></div><p class="fine-print">* Maximum speed, payload and battery figures are manufacturer specifications, not guarantees for every environment. Battery life varies with movement, interaction, settings, network conditions, temperature and battery age. Use the robot only as described in the supplied manual.</p></div></section>
  <section class="section safety-section"><div class="container safety-card">${icon("shield")}<div><span class="eyebrow">GOOD TO KNOW</span><h2>A robot is a device, not a toy.</h2><p>Set up in a clear, dry and level area. Keep hands, clothing, children and pets clear of moving joints. Do not use near stairs, water or excessive heat. Use only approved power equipment and follow the current user manual.</p><a class="text-link" href="/support">Read support and safety guidance ${icon("arrow")}</a></div></div></section>
  <section class="section next-product"><div class="container"><span class="eyebrow">KEEP EXPLORING</span><a href="/${other.shortName.toLowerCase()}"><div><span>Meet</span><h2>${other.name}</h2><p>${other.cardDescription}</p></div><img src="${other.card}" alt="${other.name}" loading="lazy" width="942" height="748">${icon("arrow")}</a></div></section>`;
  return {
    title: `${product.name} personal robot`,
    description: product.description,
    content,
    schema: productSchema(product)
  };
}

module.exports = { products, productPage };
