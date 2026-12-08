/*
 * Matrix Facial Landing — Wix Custom Element
 * Registered tag: matrix-facial-landing
 * Intended Wix element ID: matrixFacialLanding
 * Destination in Wix: public/custom-elements/matrix-facial-landing.js
 *
 * Standalone ES2020 Web Component. No React, packages, Velo APIs, build step,
 * external JavaScript, analytics, forms, booking creation, or payment flows.
 *
 * Source fidelity note: This is the body of the existing Manus facial landing
 * page. The source page's standalone header and footer are intentionally not
 * duplicated because Wix supplies those site-level elements.
 */

(() => {
  "use strict";

  const LINKS = {
    booking: "https://www.matrixmassage.net/book-appointments-salem-wi",
    facials: "https://www.matrixmassage.net/custom-facials-salem-wi",
    spa: "https://www.matrixmassage.net/spa-and-beauty-services-salem-wi",
    matrix: "https://www.matrixmassage.net/",
    headSpa: "https://headspa.matrixmassage.net/",
    painRelief: "https://painrelief.matrixmassage.net/",
    directionsFromAntioch: "https://www.google.com/maps/dir/?api=1&origin=Antioch%2C%20IL&destination=24804%2075th%20St%2C%20Salem%2C%20WI%2053168",
    directionsFromLocation: "https://www.google.com/maps/dir/?api=1&destination=24804%2075th%20St%2C%20Salem%2C%20WI%2053168",
    mapEmbed: "https://www.google.com/maps?q=24804+75th+St,+Salem,+WI+53168&output=embed",
    phone: "tel:+12629399325",
    sms: "sms:+12629399325"
  };

  const ASSETS = {
    hero: "https://static.wixstatic.com/media/e4cc43_29d2d2c569ef4c93a87eafa59b86a2dc~mv2.jpg",
    facial: "https://static.wixstatic.com/media/e4cc43_1dfe341f58b94c3cbbfde33e117bdfb0~mv2.jpg",
    bridal: "https://static.wixstatic.com/media/e4cc43_33eefdc8ea094ecf83e270238e9841c7~mv2.jpg",
    spaDay: "https://static.wixstatic.com/media/e4cc43_8aa918989d2d4f4186f3237c6c13f786~mv2.jpg"
  };

  const EXPERIENCE = [
    ["01", "Consultation + Skin Assessment", "Your provider reviews your primary goal, current cleanser and moisturizer, serums, acids, retinoids, SPF use, sensitivity, allergies and any recent waxing, peels, injections, lasers or other procedures. The skin is visually assessed for hydration, texture, visible laxity, dullness, congestion and irritation before products are selected."],
    ["02", "Professional Double Cleanse", "The service begins with professional cleansing selected to remove surface impurities and prepare the skin without using a one-formula-fits-all approach."],
    ["03", "Raspberry Enzyme", "Circadia's Raspberry Enzyme is used to provide controlled professional exfoliation and help reveal a smoother, fresher-looking surface. Exfoliation may be adjusted when the skin appears sensitive, irritated or recently exposed to strong active products."],
    ["04", "Firming Peptide Mask", "The Firming Peptide Mask is the signature portion of the Luxe Lift protocol. The professional mask creates an active, tightening sensation while supporting a visibly firmer and more lifted-looking appearance. The mask may feel progressively tight while it is active. Your provider will explain what to expect and monitor your comfort throughout the treatment."],
    ["05", "Cooling + Hydration Support", "After the firming portion of the service, cooling and hydration-focused products are used to leave the skin feeling comfortable, refreshed and replenished."],
    ["06", "Eyes, Moisture + Daily Protection", "The protocol is completed with professional eye, hydration, moisturizer and daytime protection products selected according to the service and your skin's needs."]
  ];

  const BENEFITS = [
    ["Visibly Firmer Appearance", "Designed for skin that appears less firm or defined and would benefit from an immediate cosmetic refresh."],
    ["Brighter-Looking Skin", "Professional enzyme exfoliation helps refresh dull-looking surface skin and support a more radiant appearance."],
    ["Smoother-Looking Texture", "The layered protocol helps improve the temporary appearance and feel of roughness, fine surface texture and dehydration-related lines."],
    ["Refreshed Facial Contours", "The firming protocol may help the face look more awake, refreshed and visually defined without claiming to change facial anatomy."],
    ["Event-Ready Glow", "A popular option for guests preparing for photographs, weddings, reunions, birthdays, holidays and other occasions."],
    ["Luxury Without an Invasive Procedure", "A professional cosmetic facial for guests who want visible skin refreshment without needles, surgery or procedural recovery time."]
  ];

  const GOOD_FIT = [
    "Dull or tired-looking skin",
    "A loss of visible radiance",
    "Fine-line appearance",
    "Early or moderate firmness concerns",
    "Rough or uneven-looking surface texture",
    "Dehydrated-looking skin",
    "Skin that looks less refreshed in photographs",
    "A desire for a professional pre-event facial",
    "A preference for noninvasive cosmetic skin care",
    "Interest in a professional peptide and enzyme protocol"
  ];

  const MAY_MODIFY = [
    "Active visible irritation",
    "Broken or compromised skin",
    "Significant sensitivity",
    "A previous product reaction",
    "Recent waxing in the treatment area",
    "Recent peel, laser or resurfacing treatment",
    "Recent injections or other cosmetic procedures",
    "Current use of strong retinoids, acids or exfoliants",
    "Unexplained rash, swelling, infection or painful lesions",
    "A concern that appears outside cosmetic facial scope"
  ];

  const PATHWAYS = [
    ["BRIGHTEN + SMOOTH", "For dull tone, uneven-looking texture, visible radiance, fine-line goals and event preparation. Circadia Luxe Lift may be recommended when firming and lifting are the primary cosmetic goals.", true],
    ["HYDRATE + RESTORE", "For dehydration, tightness, surface dryness and moisture support. Hydration and barrier support may need to come before a more active firming protocol."],
    ["CLEAR + BALANCE", "For congestion, clogged-looking pores and surface oil. A clarifying facial may be more appropriate when buildup is the primary concern."],
    ["CALM + SUPPORT", "For sensitive-looking, mildly red or easily reactive skin. Products, heat and exfoliation may be reduced or a gentler protocol selected."],
    ["MAINTAIN + GLOW", "For balanced skin, prevention and routine professional care. Luxe Lift may be used periodically when an extra firming and brightening focus is desired."]
  ];

  const TIMELINE = [
    ["6–12 Weeks Before", "Begin with a facial consultation and first professional treatment. Discuss active products, sensitivity, hydration, pigmentation, congestion and previous reactions."],
    ["3–6 Weeks Before", "Continue the recommended Matrix pathway and adjust products according to how the skin responded. Avoid introducing several new strong actives at once."],
    ["1–3 Weeks Before", "Complete the provider-recommended treatment and confirm a simple, consistent home routine."],
    ["Final Days Before the Event", "Do not experiment with aggressive new products, unverified treatments or multiple strong exfoliants. Follow the personalized instructions given by your provider."]
  ];

  const WHY_MATRIX = [
    "Professional Circadia Luxe Lift protocol",
    "Facial performed by a licensed cosmetology professional",
    "Consultation before treatment selection",
    "Cosmetic assessment of hydration, texture, sensitivity and visible firmness concerns",
    "Personalized modifications rather than identical treatment for every guest",
    "Matrix facial pathways for hydration, brightening, clarity, sensitivity and maintenance",
    "Boutique, family-owned environment",
    "Options to coordinate facial, Head Spa, massage and wellness services",
    "Convenient location just across the Wisconsin border from Antioch",
    "Clear cosmetic scope without medical diagnosis or exaggerated promises"
  ];

  const FAQS = [
    ["Is Matrix Massage & Bodywork located in Antioch?", "No. Matrix Massage & Bodywork is physically located at 24804 75th St. in Salem, Wisconsin. The studio is a short drive north of Antioch and just across the Wisconsin border."],
    ["How far is Matrix from Antioch, Illinois?", "Matrix is a short drive north of Antioch, just across the Wisconsin border in Salem. Travel time varies according to your starting point, traffic and road conditions. Use the live map on this page for the most accurate route."],
    ["What is the Circadia Luxe Lift Facial?", "The Circadia Luxe Lift Facial is a professional, noninvasive firming and brightening facial. The protocol combines cleansing, Raspberry Enzyme exfoliation, a Firming Peptide Mask, cooling hydration and protective finishing care to support a smoother, brighter and visibly firmer-looking complexion."],
    ["What skin concerns is Luxe Lift designed for?", "Luxe Lift is commonly selected for dull or tired-looking skin, visible firmness concerns, fine-line appearance, rough surface texture and event-preparation goals. A consultation is completed before treatment to determine whether the protocol is appropriate."],
    ["Will the facial permanently lift sagging skin?", "No cosmetic facial can permanently reposition facial tissue or provide the result of surgery, injectables, lasers or medical skin-tightening procedures. Luxe Lift is designed to improve the temporary visible appearance of firmness, brightness, smoothness and radiance."],
    ["Will I see a difference after one Luxe Lift facial?", "The professional protocol is designed to create visible firming and brightening after one treatment, and many appropriate guests notice that their skin looks fresher and more radiant. Individual response, degree of change and duration vary."],
    ["Does the Firming Peptide Mask feel tight?", "Yes. The active mask may feel progressively tight while it is working. Your provider will explain the sensation beforehand, monitor your comfort and remove the mask according to the professional protocol."],
    ["Is there downtime after the Luxe Lift Facial?", "Luxe Lift is a noninvasive cosmetic facial with no expected procedural downtime for most appropriate candidates. Individual skin responses can vary, especially when sensitivity, active products or recent procedures are involved."],
    ["Can I receive Luxe Lift before a wedding or major event?", "Yes, it may be appropriate for event-preparation goals. For a major event, Matrix recommends beginning approximately 6–12 weeks ahead whenever possible so your provider can evaluate your skin, observe its response and develop a gradual plan rather than relying on an aggressive last-minute treatment."],
    ["Can I book Luxe Lift the day before my event?", "Contact Matrix before scheduling. Timing depends on your previous experience with the protocol, sensitivity, current products and recent procedures. A first-time active treatment should not be assumed appropriate immediately before an important event."],
    ["Is Luxe Lift appropriate for sensitive skin?", "It depends on the type and degree of sensitivity. Your provider will review your history and visually assess the skin. The protocol may be adjusted, replaced with a gentler facial or postponed when irritation or sensitivity makes the full service inappropriate."],
    ["Should I stop retinoids or acids before my facial?", "Tell your provider exactly what you use and how often you use it before the appointment. Do not follow a universal internet waiting period. Matrix will provide instructions based on the products, your skin, the treatment and advice from any medical professional managing your skin care."],
    ["What should I disclose before Luxe Lift?", "Disclose allergies, previous reactions, pregnancy or nursing status, topical prescriptions, retinoids, acids, recent waxing, peels, injections, lasers, resurfacing treatments and other recent cosmetic or medical procedures."],
    ["Who performs facial services at Matrix?", "Matrix facial services are performed by a licensed cosmetology professional within cosmetic skin-care scope."],
    ["Is this facial only for women?", "No. Luxe Lift and other Matrix facial services are available to guests of all genders. Treatment is selected according to the person's skin, comfort and cosmetic goals."],
    ["Can I plan a girls' facial day near Antioch?", "Yes. Matrix can help coordinate a small girls' spa day using available facial, Head Spa, massage and wellness services. Appointments must be arranged in advance and may be staggered according to provider, room and service availability."],
    ["Can Matrix accommodate a bridal party?", "Small bridal and pre-wedding spa itineraries may be coordinated in advance. Matrix is a boutique appointment-based studio rather than a large resort spa, so timing depends on the number of guests, selected services, providers and rooms available."],
    ["Can I combine Luxe Lift with a Head Spa?", `Matrix may be able to coordinate facial and Head Spa appointments based on the services selected and current availability. Visit the <a href="${LINKS.headSpa}" target="_blank" rel="noopener noreferrer">Japanese Head Spa near Antioch page</a> or text Matrix to discuss a personalized spa-day itinerary.`],
    ["How much does the Luxe Lift Facial cost?", "Current pricing and appointment length are shown in the booking system, or you may text Matrix at 262-939-9325."],
    ["How do I book a Luxe Lift Facial near Antioch?", "Use the Book Luxe Lift button on this page or text \"LUXE LIFT\" to Matrix Massage & Bodywork at 262-939-9325. The studio is located at 24804 75th St. in Salem, Wisconsin. Select a facial appointment and write 'Luxe Lift' in the appointment notes, or text LUXE LIFT to 262-939-9325."]
  ];

  const icon = (name) => {
    const icons = {
      pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s7-5.08 7-12a7 7 0 1 0-14 0c0 6.92 7 12 7 12Z"></path><circle cx="12" cy="9" r="2.25"></circle></svg>',
      phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.62 2.64a2 2 0 0 1-.45 2.11L8 9.75a16 16 0 0 0 6 6l1.28-1.28a2 2 0 0 1 2.11-.45c.86.29 1.74.5 2.64.62A2 2 0 0 1 22 16.92Z"></path></svg>',
      message: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-9 8.5 9.74 9.74 0 0 1-4.3-1L3 20l1.1-4.1A8.36 8.36 0 0 1 3 11.5a8.5 8.5 0 0 1 17 0Z"></path></svg>',
      chevron: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"></path></svg>'
    };
    return icons[name] || "";
  };

  const listItems = (items) => items
    .map((item) => `<li><span aria-hidden="true"></span>${item}</li>`)
    .join("");

  const external = (
    href,
    label,
    className = "button button--solid"
  ) =>
    `<a class="${className}" href="${href}" target="_blank" rel="noopener noreferrer">${label}</a>`;

  const styles = `
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600&family=Lato:ital,wght@0,400;0,700;1,400&family=Montserrat:wght@400;500;600;700&display=swap');

    :host { display:block; width:100%; color:#111; font-family:Lato,Arial,sans-serif; }
    *, *::before, *::after { box-sizing:border-box; }
    a { color:inherit; text-decoration:none; }
    a:focus-visible, button:focus-visible { outline:3px solid #d6b46c; outline-offset:4px; }
    img { max-width:100%; display:block; }

    .page { overflow:hidden; background:#fff; }

    .hero {
      min-height:min(900px, 100svh);
      min-height:700px;
      position:relative;
      display:grid;
      place-items:center;
      isolation:isolate;
      color:#fff;
      background:#0a0a0a;
    }

    .hero__media {
      position:absolute;
      inset:0;
      z-index:-2;
      background:linear-gradient(120deg,#0a0a0a,#234b4c);
    }

    .hero__media img {
      height:100%;
      width:100%;
      object-fit:cover;
    }

    .hero__wash {
      position:absolute;
      inset:0;
      z-index:-1;
      background:linear-gradient(
        to bottom,
        rgba(10,10,10,.68),
        rgba(10,10,10,.28) 45%,
        rgba(10,10,10,.82)
      );
    }

    .hero__body {
      width:min(100% - 32px, 1080px);
      padding:110px 0 74px;
      text-align:center;
    }

    .breadcrumbs,
    .location-line,
    .hero__actions,
    .section-nav,
    .cta-actions,
    .location-actions {
      display:flex;
      align-items:center;
      justify-content:center;
      flex-wrap:wrap;
    }

    .breadcrumbs {
      gap:8px;
      margin:0 0 30px;
      color:rgba(255,255,255,.68);
      font:500 10px/1.4 Montserrat,Arial,sans-serif;
      letter-spacing:1.5px;
      text-transform:uppercase;
    }

    .breadcrumbs a:hover { color:#a8d8d5; }

    .breadcrumbs b {
      color:rgba(255,255,255,.38);
      font-size:15px;
      font-weight:400;
    }

    .eyebrow {
      margin:0 0 18px;
      color:#4dc2bd;
      font:700 12px/1.4 Montserrat,Arial,sans-serif;
      letter-spacing:4px;
      text-transform:uppercase;
    }

    h1,h2,h3,p { margin-top:0; }

    h1,h2,h3 {
      font-family:'Cormorant Garamond',Georgia,serif;
    }

    h1 {
      max-width:900px;
      margin:0 auto 24px;
      color:#fff;
      font-size:clamp(2.85rem,7vw,5.3rem);
      font-weight:600;
      line-height:.97;
    }

    h1 em {
      color:#a8d8d5;
      font-weight:500;
    }

    .hero__lead {
      max-width:760px;
      margin:0 auto 14px;
      color:rgba(255,255,255,.91);
      font-size:clamp(1.04rem,2.3vw,1.28rem);
      line-height:1.65;
    }

    .hero__note {
      max-width:780px;
      margin:0 auto 14px;
      color:rgba(255,255,255,.76);
      font:italic clamp(1.1rem,2.2vw,1.37rem)/1.42 'Cormorant Garamond',Georgia,serif;
    }

    .hero__disclaimer {
      max-width:650px;
      margin:0 auto 34px;
      color:rgba(255,255,255,.58);
      font-size:.78rem;
      line-height:1.55;
    }

    .hero__actions,
    .cta-actions {
      gap:14px;
      margin-bottom:30px;
    }

    .button {
      display:inline-flex;
      align-items:center;
      justify-content:center;
      min-height:48px;
      padding:14px 24px;
      border:2px solid transparent;
      text-align:center;
      font:700 11px/1.25 Montserrat,Arial,sans-serif;
      letter-spacing:1.7px;
      text-transform:uppercase;
      transition:
        background-color .18s ease,
        color .18s ease,
        border-color .18s ease,
        transform .18s ease;
    }

    .button:hover { transform:translateY(-2px); }
    .button:active { transform:scale(.98); }

    .button--solid {
      background:#fff;
      color:#101010;
    }

    .button--solid:hover {
      background:#0f8f8c;
      color:#fff;
    }

    .button--outline-light {
      border-color:rgba(255,255,255,.66);
      color:#fff;
    }

    .button--outline-light:hover {
      background:rgba(255,255,255,.12);
    }

    .button--teal {
      background:#0f8f8c;
      color:#fff;
    }

    .button--teal:hover {
      background:#0a6e6b;
    }

    .button--outline-teal {
      border-color:#0f8f8c;
      color:#0f8f8c;
    }

    .button--outline-teal:hover {
      background:#0f8f8c;
      color:#fff;
    }

    .location-line {
      gap:12px 17px;
      color:rgba(255,255,255,.7);
      font-size:.9rem;
    }

    .location-line a {
      display:inline-flex;
      align-items:center;
      gap:7px;
    }

    .location-line a:hover {
      color:#a8d8d5;
    }

    .location-line svg,
    .location-card svg {
      width:17px;
      height:17px;
      fill:none;
      stroke:#0f8f8c;
      stroke-width:1.8;
      stroke-linecap:round;
      stroke-linejoin:round;
      flex:0 0 auto;
    }

    .section-nav {
      gap:0;
      padding:12px 18px;
      background:#101010;
      box-shadow:0 8px 22px rgba(0,0,0,.14);
    }

    .section-nav a {
      padding:9px 13px;
      color:rgba(255,255,255,.78);
      font:600 10px/1.1 Montserrat,Arial,sans-serif;
      letter-spacing:1.25px;
      text-transform:uppercase;
    }

    .section-nav a:hover {
      color:#4dc2bd;
    }

    .section {
      padding:76px max(20px, calc((100vw - 1200px) / 2));
      scroll-margin-top:8px;
    }

    .section--cream { background:#f7f1e8; }
    .section--dark { background:#0a0a0a; color:#fff; }

    .section__inner {
      width:100%;
      max-width:1020px;
      margin:0 auto;
    }

    .section__inner--wide { max-width:1200px; }
    .section__inner--narrow { max-width:820px; }

    .kicker {
      margin:0 0 12px;
      color:#0f8f8c;
      font:700 11px/1.3 Montserrat,Arial,sans-serif;
      letter-spacing:3px;
      text-transform:uppercase;
    }

    .center { text-align:center; }

    h2 {
      max-width:900px;
      margin:0 0 25px;
      color:#111;
      font-size:clamp(2.25rem,5.5vw,4rem);
      font-weight:600;
      line-height:1.03;
    }

    .center h2 {
      margin-left:auto;
      margin-right:auto;
    }

    .section--dark h2 { color:#fff; }

    h3 {
      margin:0 0 9px;
      color:#111;
      font-size:1.55rem;
      font-weight:600;
      line-height:1.1;
    }

    .section--dark h3 { color:#fff; }

    .prose {
      color:#333;
      font-size:1.05rem;
      line-height:1.68;
    }

    .prose > * + * { margin-top:17px; }

    .section--dark .prose {
      color:rgba(255,255,255,.68);
    }

    .prose a {
      color:#0f8f8c;
      text-decoration:underline;
      text-underline-offset:3px;
    }

    .section--dark .prose a {
      color:#a8d8d5;
    }

    .intro-grid,
    .feature-grid,
    .two-col {
      display:grid;
      gap:42px;
      align-items:center;
    }

    .intro-grid,
    .feature-grid {
      grid-template-columns:repeat(2,minmax(0,1fr));
    }

    .copy-image { position:relative; }

    .copy-image img {
      width:100%;
      height:480px;
      object-fit:cover;
      box-shadow:0 18px 46px rgba(0,0,0,.22);
    }

    .copy-image::after {
      content:"";
      position:absolute;
      width:88px;
      height:88px;
      border:2px solid rgba(15,143,140,.45);
      left:-16px;
      bottom:-16px;
      pointer-events:none;
    }

    .copy-image--right::after {
      border-color:rgba(214,180,108,.62);
      left:auto;
      right:-16px;
    }

    .highlight-grid,
    .card-grid,
    .pathways,
    .why-grid {
      display:grid;
      gap:16px;
    }

    .highlight-grid {
      grid-template-columns:repeat(2,minmax(0,1fr));
      margin:30px 0;
    }

    .highlight {
      display:flex;
      gap:12px;
      padding:17px 18px;
      background:#f7f1e8;
      color:#333;
      font-size:.98rem;
      line-height:1.45;
    }

    .highlight::before,
    .why-grid li::before,
    .check-list li::before {
      content:"";
      width:6px;
      height:6px;
      margin-top:.55em;
      border-radius:50%;
      flex:0 0 auto;
      background:#0f8f8c;
    }

    .quote {
      margin:22px auto 0;
      color:#555;
      font:italic 1.35rem/1.45 'Cormorant Garamond',Georgia,serif;
      text-align:center;
    }

    .muted {
      max-width:720px;
      margin:0 auto 42px;
      color:#555;
      font-size:1.02rem;
      line-height:1.6;
    }

    .section--dark .muted {
      color:rgba(255,255,255,.6);
    }

    .experience-grid {
      display:grid;
      grid-template-columns:repeat(2,minmax(0,1fr));
      gap:22px;
    }

    .step {
      padding:27px;
      border:1px solid rgba(255,255,255,.14);
    }

    .step:hover {
      border-color:rgba(15,143,140,.8);
    }

    .step__number {
      display:block;
      margin-bottom:10px;
      color:#0f8f8c;
      font:400 3rem/.8 'Cormorant Garamond',Georgia,serif;
    }

    .step h3 {
      font:700 .76rem/1.45 Montserrat,Arial,sans-serif;
      letter-spacing:1.5px;
      text-transform:uppercase;
    }

    .step p {
      margin:0;
      color:rgba(255,255,255,.66);
      font-size:.91rem;
      line-height:1.6;
    }

    .card-grid {
      grid-template-columns:repeat(3,minmax(0,1fr));
    }

    .card {
      padding:28px;
      background:#fff;
      box-shadow:0 3px 16px rgba(30,35,32,.06);
    }

    .card__rule {
      width:32px;
      height:2px;
      margin-bottom:19px;
      background:#0f8f8c;
    }

    .card p {
      margin:0;
      color:#555;
      font-size:.92rem;
      line-height:1.6;
    }

    .notice {
      max-width:760px;
      margin:38px auto 0;
      padding:20px 22px;
      border-left:4px solid #0f8f8c;
      background:#fff;
      color:#333;
      font-size:.92rem;
      line-height:1.6;
    }

    .notice--gold {
      border-color:#d6b46c;
    }

    .split-card { padding:30px; }
    .split-card--cream { background:#f7f1e8; }
    .split-card--dark { background:#0a0a0a; }

    .split-card h3 {
      margin-bottom:22px;
      font:700 .76rem/1.45 Montserrat,Arial,sans-serif;
      letter-spacing:1.5px;
      text-transform:uppercase;
    }

    .split-card--dark h3 { color:#fff; }

    .check-list,
    .why-grid {
      padding:0;
      margin:0;
      list-style:none;
    }

    .check-list {
      display:grid;
      gap:11px;
    }

    .check-list li,
    .why-grid li {
      display:flex;
      gap:11px;
      align-items:flex-start;
      color:#333;
      font-size:.93rem;
      line-height:1.45;
    }

    .split-card--dark .check-list li {
      color:rgba(255,255,255,.72);
    }

    .pathways {
      grid-template-columns:repeat(3,minmax(0,1fr));
    }

    .pathway {
      min-height:174px;
      padding:24px;
      border:1px solid rgba(255,255,255,.13);
    }

    .pathway--active {
      border-color:#0f8f8c;
      background:rgba(15,143,140,.1);
    }

    .pathway h3 {
      color:rgba(255,255,255,.67);
      font:700 .76rem/1.45 Montserrat,Arial,sans-serif;
      letter-spacing:1.6px;
      text-transform:uppercase;
    }

    .pathway--active h3 { color:#4dc2bd; }

    .pathway p {
      margin:0;
      color:rgba(255,255,255,.64);
      font-size:.91rem;
      line-height:1.58;
    }

    .timeline {
      display:grid;
      gap:20px;
      position:relative;
    }

    .timeline-card {
      width:calc(50% - 24px);
      padding:26px;
      background:#fff;
      box-shadow:0 3px 16px rgba(30,35,32,.06);
    }

    .timeline-card:nth-child(even) {
      margin-left:auto;
    }

    .timeline-card h3 {
      color:#0f8f8c;
      font:700 .76rem/1.45 Montserrat,Arial,sans-serif;
      letter-spacing:1.6px;
      text-transform:uppercase;
    }

    .timeline-card p {
      margin:0;
      color:#333;
      font-size:.92rem;
      line-height:1.6;
    }

    .spa-grid {
      display:grid;
      grid-template-columns:repeat(3,minmax(0,1fr));
      gap:20px;
    }

    .spa-card {
      min-height:205px;
      padding:27px;
      border:1px solid rgba(255,255,255,.13);
    }

    .spa-card:hover {
      border-color:rgba(15,143,140,.8);
    }

    .spa-card .card__rule {
      width:24px;
      background:#d6b46c;
    }

    .spa-card p {
      margin:0;
      color:rgba(255,255,255,.68);
      font-size:.91rem;
      line-height:1.6;
    }

    .spa-card a {
      color:#a8d8d5;
      text-decoration:underline;
      text-underline-offset:3px;
    }

    .dark-notice {
      max-width:760px;
      margin:30px auto;
      padding:20px 22px;
      border:1px solid rgba(255,255,255,.12);
      background:rgba(255,255,255,.045);
      color:rgba(255,255,255,.72);
      font-size:.92rem;
      line-height:1.6;
    }

    .location-card {
      padding:31px;
      background:#fff;
      box-shadow:0 3px 16px rgba(30,35,32,.06);
    }

    .location-card .kicker {
      margin-bottom:22px;
    }

    .location-card__items {
      display:grid;
      gap:14px;
      margin:0 0 27px;
    }

    .location-card__items > * {
      display:flex;
      align-items:flex-start;
      gap:12px;
      color:#333;
      font-size:.96rem;
      line-height:1.45;
    }

    .location-card__items a:hover {
      color:#0f8f8c;
    }

    .location-card__items strong {
      display:block;
      color:#111;
    }

    .location-actions {
      display:grid;
      gap:12px;
    }

    .map {
      overflow:hidden;
      margin:32px 0 20px;
      box-shadow:0 12px 30px rgba(0,0,0,.14);
    }

    .map iframe {
      display:block;
      width:100%;
      height:420px;
      border:0;
    }

    .map-note {
      margin:0 0 25px;
      color:#555;
      text-align:center;
      font-size:.8rem;
    }

    .map-note a {
      color:#0f8f8c;
      text-decoration:underline;
    }

    .why-grid {
      grid-template-columns:repeat(2,minmax(0,1fr));
      gap:14px;
      margin:0 0 34px;
    }

    .why-grid li {
      padding:16px 17px;
      background:#fff;
      box-shadow:0 3px 16px rgba(30,35,32,.06);
    }

    .pull-quote {
      max-width:760px;
      margin:0 auto 34px;
      color:#111;
      text-align:center;
      font:italic clamp(1.45rem,3vw,2rem)/1.22 'Cormorant Garamond',Georgia,serif;
    }

    .faq-list {
      border-top:1px solid #e5ddd0;
    }

    .faq {
      border-bottom:1px solid #e5ddd0;
    }

    .faq button {
      display:flex;
      width:100%;
      padding:20px 0;
      border:0;
      background:transparent;
      color:#111;
      cursor:pointer;
      text-align:left;
    }

    .faq button:hover .faq__question {
      color:#0f8f8c;
    }

    .faq__question {
      flex:1;
      padding-right:20px;
      font:600 1.22rem/1.22 'Cormorant Garamond',Georgia,serif;
      transition:color .18s ease;
    }

    .faq__chevron {
      width:21px;
      height:21px;
      fill:none;
      stroke:#0f8f8c;
      stroke-width:2;
      stroke-linecap:round;
      stroke-linejoin:round;
      transition:transform .18s ease;
      flex:0 0 auto;
    }

    .faq button[aria-expanded="true"] .faq__chevron {
      transform:rotate(180deg);
    }

    .faq__answer {
      display:none;
      padding:0 42px 20px 0;
      color:#555;
      font-size:.91rem;
      line-height:1.6;
    }

    .faq__answer.is-open {
      display:block;
    }

    .faq__answer a {
      color:#0f8f8c;
      text-decoration:underline;
      text-underline-offset:3px;
    }

    .final {
      position:relative;
      isolation:isolate;
      padding:112px max(20px, calc((100vw - 900px) / 2));
      color:#fff;
      text-align:center;
      background:#0a0a0a;
    }

    .final__image {
      position:absolute;
      inset:0;
      z-index:-2;
      width:100%;
      height:100%;
      object-fit:cover;
    }

    .final::after {
      content:"";
      position:absolute;
      inset:0;
      z-index:-1;
      background:rgba(10,10,10,.77);
    }

    .final h2 {
      color:#fff;
    }

    .final .prose {
      max-width:760px;
      margin:0 auto;
      color:rgba(255,255,255,.83);
    }

    .final .prose p + p {
      color:rgba(255,255,255,.7);
    }

    .contact-stack {
      margin:0 0 21px;
      color:rgba(255,255,255,.65);
      font-size:.91rem;
      line-height:1.55;
    }

    .contact-stack a:hover,
    .final .prose a:hover {
      color:#4dc2bd;
    }

    .final .prose a {
      color:#a8d8d5;
      text-decoration:underline;
      text-underline-offset:3px;
    }

    @media (max-width: 900px) {
      .card-grid,
      .spa-grid,
      .pathways {
        grid-template-columns:repeat(2,minmax(0,1fr));
      }

      .section {
        padding-top:62px;
        padding-bottom:62px;
      }
    }

    @media (max-width: 700px) {
      .hero { min-height:680px; }

      .hero__body {
        padding-top:82px;
        padding-bottom:56px;
      }

      .breadcrumbs {
        margin-bottom:23px;
      }

      .eyebrow {
        letter-spacing:2.8px;
      }

      .section-nav {
        justify-content:flex-start;
        overflow:auto;
        flex-wrap:nowrap;
        white-space:nowrap;
        -webkit-overflow-scrolling:touch;
      }

      .section-nav a {
        padding-left:10px;
        padding-right:10px;
      }

      .intro-grid,
      .feature-grid,
      .two-col,
      .experience-grid,
      .card-grid,
      .spa-grid,
      .pathways,
      .why-grid {
        grid-template-columns:1fr;
      }

      .copy-image {
        order:2;
      }

      .copy-image img {
        height:340px;
      }

      .copy-image::after {
        width:62px;
        height:62px;
        left:-10px;
        bottom:-10px;
      }

      .copy-image--right::after {
        left:auto;
        right:-10px;
      }

      .highlight-grid {
        grid-template-columns:1fr;
      }

      .timeline-card,
      .timeline-card:nth-child(even) {
        width:100%;
        margin-left:0;
      }

      .map iframe {
        height:330px;
      }

      .button {
        width:100%;
      }

      .hero__actions,
      .cta-actions {
        width:100%;
      }

      .location-line {
        flex-direction:column;
        gap:10px;
      }

      .section {
        padding-left:20px;
        padding-right:20px;
      }

      .faq__answer {
        padding-right:0;
      }

      .final {
        padding-top:86px;
        padding-bottom:86px;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      *,
      *::before,
      *::after {
        scroll-behavior:auto!important;
        transition:none!important;
        animation:none!important;
      }
    }
  `;

  class MatrixFacialLanding extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" });
    }

    connectedCallback() {
      if (this.shadowRoot.childNodes.length) return;

      this.shadowRoot.innerHTML = `
        <style>${styles}</style>
        ${this.render()}
      `;

      this.bindFaqs();
      this.bindNavigation();

      this.dispatchEvent(
        new CustomEvent("matrix-facial-landing-ready", {
          bubbles: true,
          composed: true
        })
      );
    }

    bindFaqs() {
      const buttons = Array.from(
        this.shadowRoot.querySelectorAll("[data-faq-trigger]")
      );

      buttons.forEach((button) => {
        button.addEventListener("click", () => {
          const next =
            button.getAttribute("aria-expanded") !== "true";

          buttons.forEach((otherButton) => {
            const otherAnswer =
              this.shadowRoot.getElementById(
                otherButton.getAttribute("aria-controls")
              );

            otherButton.setAttribute(
              "aria-expanded",
              "false"
            );

            otherAnswer.classList.remove("is-open");
          });

          if (next) {
            const answer =
              this.shadowRoot.getElementById(
                button.getAttribute("aria-controls")
              );

            button.setAttribute(
              "aria-expanded",
              "true"
            );

            answer.classList.add("is-open");
          }
        });
      });
    }

    bindNavigation() {
      this.shadowRoot
        .querySelectorAll('a[href^="#matrix-"]')
        .forEach((link) => {
          link.addEventListener("click", (event) => {
            const target =
              this.shadowRoot.querySelector(
                link.getAttribute("href")
              );

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
              behavior: "smooth",
              block: "start"
            });
          });
        });
    }

    render() {
      const experiences = EXPERIENCE
        .map(
          ([number, heading, copy]) => `
            <article class="step">
              <span class="step__number">${number}</span>
              <h3>${heading}</h3>
              <p>${copy}</p>
            </article>
          `
        )
        .join("");

      const benefits = BENEFITS
        .map(
          ([heading, copy]) => `
            <article class="card">
              <div class="card__rule"></div>
              <h3>${heading}</h3>
              <p>${copy}</p>
            </article>
          `
        )
        .join("");

      const pathways = PATHWAYS
        .map(
          ([heading, copy, active]) => `
            <article class="pathway${active ? " pathway--active" : ""}">
              <h3>${heading}</h3>
              <p>${copy}</p>
            </article>
          `
        )
        .join("");

      const timeline = TIMELINE
        .map(
          ([heading, copy]) => `
            <article class="timeline-card">
              <h3>${heading}</h3>
              <p>${copy}</p>
            </article>
          `
        )
        .join("");

      const why =
        WHY_MATRIX
          .map((item) => `<li>${item}</li>`)
          .join("");

      const faqs =
        FAQS
          .map(
            ([question, answer], index) => `
              <article class="faq">
                <button
                  type="button"
                  data-faq-trigger
                  aria-expanded="false"
                  aria-controls="matrix-faq-${index}"
                  id="matrix-faq-button-${index}"
                >
                  <span class="faq__question">${question}</span>
                  <span class="faq__chevron">${icon("chevron")}</span>
                </button>

                <div
                  class="faq__answer"
                  id="matrix-faq-${index}"
                  role="region"
                  aria-labelledby="matrix-faq-button-${index}"
                >
                  <p>${answer}</p>
                </div>
              </article>
            `
          )
          .join("");

      return `
        <main
          class="page"
          aria-label="Circadia Luxe Lift Facial near Antioch"
        >

          <section
            class="hero"
            aria-labelledby="matrix-hero-title"
          >

            <div class="hero__media">
              <img
                src="${ASSETS.hero}"
                alt="Circadia Luxe Lift firming facial near Antioch Illinois at Matrix Massage and Bodywork"
              >
            </div>

            <div class="hero__wash"></div>

            <div class="hero__body">

              <nav
                class="breadcrumbs"
                aria-label="Breadcrumb"
              >
                <a
                  href="${LINKS.matrix}"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Matrix
                </a>

                <b aria-hidden="true">›</b>

                <a
                  href="${LINKS.spa}"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Spa &amp; Beauty Services
                </a>

                <b aria-hidden="true">›</b>

                <span>Luxe Lift</span>
              </nav>

              <p class="eyebrow">
                Firm • Brighten • Refresh
              </p>

              <h1 id="matrix-hero-title">
                Circadia Luxe Lift Facial
                <br>
                <em>Near Antioch, Illinois</em>
              </h1>

              <p class="hero__lead">
                Looking for a results-focused facial near Antioch for skin that appears dull, tired, less firm or not quite as lifted as it used to? Matrix Massage &amp; Bodywork offers the professional Circadia Luxe Lift Facial just across the Wisconsin border in Salem. This layered facial combines professional cleansing, Raspberry Enzyme exfoliation, a Firming Peptide Mask and hydration-focused finishing care for a visibly fresher, brighter and firmer-looking complexion.
              </p>

              <p class="hero__note">
                A luxury facial for fine-line, firmness, radiance and event-preparation goals—with no expected downtime for most appropriate candidates.
              </p>

              <p class="hero__disclaimer">
                Individual responses vary. A consultation is completed before treatment, and the protocol may be modified or postponed when appropriate.
              </p>

              <div class="hero__actions">
                ${external(
                  LINKS.booking,
                  "Book the Luxe Lift Facial"
                )}

                ${external(
                  LINKS.facials,
                  "View All Matrix Facial Services",
                  "button button--outline-light"
                )}
              </div>

              <div class="location-line">

                <span>
                  ${icon("pin")}
                  24804 75th St., Salem, WI 53168
                </span>

                <a href="${LINKS.sms}">
                  ${icon("message")}
                  Text 262-939-9325
                </a>

                <a
                  href="${LINKS.directionsFromAntioch}"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Directions from Antioch →
                </a>

              </div>

            </div>
          </section>

          <nav
            class="section-nav"
            aria-label="On-page navigation"
          >
            <a href="#matrix-luxe-lift">Luxe Lift</a>
            <a href="#matrix-benefits">Benefits</a>
            <a href="#matrix-experience">The Experience</a>
            <a href="#matrix-event-prep">Event Prep</a>
            <a href="#matrix-spa-days">Spa Days</a>
            <a href="#matrix-directions">Directions</a>
            <a href="#matrix-faqs">FAQs</a>
          </nav>

          <section
            class="section section--cream"
            id="matrix-luxe-lift"
            aria-labelledby="matrix-intro-heading"
          >

            <div
              class="section__inner section__inner--wide intro-grid"
            >

              <div>

                <p class="kicker">
                  Just Across the Wisconsin Border
                </p>

                <h2 id="matrix-intro-heading">
                  A Firming and Brightening Facial Worth the Short Drive From Antioch
                </h2>

                <div class="prose">

                  <p>
                    When your skin looks tired even when you are not—or fine lines, dullness and a softer-looking jawline begin changing what you see in the mirror—another layer of moisturizer may not create the visible refresh you want.
                  </p>

                  <p>
                    The Circadia Luxe Lift Facial is a professional, noninvasive treatment designed for guests seeking a firmer, brighter and more revitalized appearance without scheduling an invasive procedure. Matrix offers the protocol inside a quiet, family-owned boutique studio in Salem, Wisconsin, a short drive north of Antioch and just across the state line.
                  </p>

                  <p>
                    Every appointment begins with a consultation about your skin, current products, sensitivities, recent treatments and cosmetic goals. Your provider evaluates hydration, texture, sensitivity and visible firmness concerns before deciding whether the full Luxe Lift protocol is appropriate or should be modified.
                  </p>

                  <p>
                    The result is not a one-size-fits-all salon facial. It is a structured professional protocol delivered with the personalization, relaxation and careful skin observation that define Matrix facial services.
                  </p>

                  <p>
                    For hydration, congestion, sensitivity and other facial options, explore the
                    <a
                      href="${LINKS.facials}"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      complete Matrix facial menu in Salem
                    </a>.
                  </p>

                </div>
              </div>

              <figure class="copy-image">

                <img
                  src="${ASSETS.facial}"
                  loading="lazy"
                  alt="Licensed cosmetology professional performing a Matrix facial near Antioch Illinois"
                >

              </figure>

            </div>
          </section>

          <section
            class="section"
            aria-labelledby="matrix-protocol-heading"
          >

            <div
              class="section__inner section__inner--narrow center"
            >

              <p class="kicker">
                The Protocol
              </p>

              <h2 id="matrix-protocol-heading">
                What Is the Circadia Luxe Lift Facial?
              </h2>

              <div class="prose">

                <p>
                  Luxe Lift is a professional Circadia facial protocol created to address visible signs of skin aging through a layered combination of cleansing, enzyme exfoliation, peptide-rich firming care, cooling hydration and protective finishing products.
                </p>

                <p>
                  The experience is designed to improve the immediate appearance of firmness, brightness, texture and radiance. Many appropriate guests choose it when their skin appears dull, tired, less resilient or less defined—especially before photographs, celebrations and important events.
                </p>

                <p>
                  Unlike an injectable, laser treatment or surgical procedure, Luxe Lift is a cosmetic facial. It does not alter facial structure or produce the result of a medical lift. Its purpose is to help skin look smoother, brighter, refreshed and visibly firmer after a professional skin-care treatment.
                </p>

              </div>

              <div class="highlight-grid">

                <div class="highlight">
                  Professional Circadia protocol
                </div>

                <div class="highlight">
                  Noninvasive cosmetic facial
                </div>

                <div class="highlight">
                  Visible firming and brightening focus
                </div>

                <div class="highlight">
                  No expected procedural downtime for most appropriate candidates
                </div>

              </div>

              <p class="quote">
                Results vary according to skin condition, age, hydration, home care, lifestyle and treatment consistency.
              </p>

            </div>
          </section>

          <section
            class="section section--dark"
            id="matrix-experience"
            aria-labelledby="matrix-experience-heading"
          >

            <div
              class="section__inner section__inner--wide"
            >

              <p class="kicker center">
                Step by Step
              </p>

              <h2
                class="center"
                id="matrix-experience-heading"
              >
                What Happens During a Luxe Lift Facial?
              </h2>

              <p class="muted center">
                Exact steps, steam, facial massage, LED use and finishing products may be adjusted according to the client's skin, provider assessment and current Matrix protocol.
              </p>

              <div class="experience-grid">
                ${experiences}
              </div>

              <div
                class="center"
                style="margin-top:38px"
              >
                ${external(
                  LINKS.facials,
                  "Compare All Matrix Facial Options",
                  "button button--outline-light"
                )}
              </div>

            </div>
          </section>

          <section
            class="section section--cream"
            id="matrix-benefits"
            aria-labelledby="matrix-benefits-heading"
          >

            <div
              class="section__inner section__inner--wide"
            >

              <p class="kicker center">
                What Luxe Lift Is Designed to Do
              </p>

              <h2
                class="center"
                id="matrix-benefits-heading"
              >
                What Is Luxe Lift Designed to Do?
              </h2>

              <div class="card-grid">
                ${benefits}
              </div>

              <div class="notice">
                <strong>
                  Luxe Lift is not a facelift, injectable, laser treatment or medical skin-tightening procedure.
                </strong>
                It does not permanently reposition tissue or erase wrinkles. The service is designed to create cosmetic improvements in visible firmness, brightness, hydration and overall appearance. Individual results and duration vary.
              </div>

            </div>
          </section>

          <section
            class="section"
            aria-labelledby="matrix-candidacy-heading"
          >

            <div
              class="section__inner section__inner--wide"
            >

              <p class="kicker center">
                Candidacy
              </p>

              <h2
                class="center"
                id="matrix-candidacy-heading"
              >
                Is the Circadia Luxe Lift Facial Right for You?
              </h2>

              <p class="muted center">
                Luxe Lift may be an appropriate option when your primary goal is visible firming, brightening and event-ready radiance.
              </p>

              <div class="two-col">

                <article
                  class="split-card split-card--cream"
                >

                  <h3>
                    You May Love Luxe Lift If You Notice:
                  </h3>

                  <ul class="check-list">
                    ${listItems(GOOD_FIT)}
                  </ul>

                </article>

                <article
                  class="split-card split-card--dark"
                >

                  <h3>
                    Your Provider May Modify or Postpone If You Have:
                  </h3>

                  <ul class="check-list">
                    ${listItems(MAY_MODIFY)}
                  </ul>

                </article>

              </div>

              <div class="notice notice--gold">
                Disclose all medications, topical prescriptions, allergies, pregnancy or nursing status, recent procedures and current active products before treatment. Matrix does not diagnose skin disease. When a concern appears severe, sudden, painful, infected or outside spa-service scope, the appointment may be modified or postponed and medical evaluation may be recommended.
              </div>

            </div>
          </section>

          <section
            class="section section--dark"
            aria-labelledby="matrix-pathways-heading"
          >

            <div
              class="section__inner section__inner--wide"
            >

              <p class="kicker center">
                Personalized Care
              </p>

              <h2
                class="center"
                id="matrix-pathways-heading"
              >
                Luxe Lift Is a Protocol—Your Skin Still Receives a Personalized Plan
              </h2>

              <p class="muted center">
                Luxe Lift most closely supports the Matrix BRIGHTEN + SMOOTH pathway when firmness, visible radiance, event preparation and smoother-looking texture are the primary goals. However, not every guest needs the same treatment on every visit.
              </p>

              <div class="pathways">
                ${pathways}
              </div>

              <p
                class="quote"
                style="color:rgba(255,255,255,.45)"
              >
                The pathway is a cosmetic-care recommendation, not a medical diagnosis.
              </p>

            </div>
          </section>

          <section
            class="section section--cream"
            id="matrix-event-prep"
            aria-labelledby="matrix-event-heading"
          >

            <div
              class="section__inner section__inner--wide"
            >

              <p class="kicker center">
                Timing Matters
              </p>

              <h2
                class="center"
                id="matrix-event-heading"
              >
                Planning Luxe Lift Before a Wedding or Important Event
              </h2>

              <p class="muted center">
                A single Luxe Lift facial can be selected for an immediate visible refresh, but the strongest event-preparation plan begins before the final week. For a wedding, milestone birthday, professional photography, reunion or other major event, contact Matrix approximately 6–12 weeks in advance whenever possible.
              </p>

              <div class="timeline">
                ${timeline}
              </div>

              <div class="notice notice--gold">
                The exact schedule depends on the skin and the services selected. More treatment is not always better. Your provider may recommend fewer visits, wider spacing or a gentler protocol. Do not guarantee flawless skin by a particular date.
              </div>

            </div>
          </section>

          <section
            class="section"
            aria-labelledby="matrix-bridal-heading"
          >

            <div
              class="section__inner section__inner--wide feature-grid"
            >

              <figure
                class="copy-image copy-image--right"
              >

                <img
                  src="${ASSETS.bridal}"
                  loading="lazy"
                  alt="Bridal skin-preparation facial near Antioch Illinois at Matrix Massage and Bodywork"
                >

              </figure>

              <div>

                <p class="kicker">
                  Bridal Preparation
                </p>

                <h2 id="matrix-bridal-heading">
                  Bridal Facial and Wedding Skin Preparation Near Antioch
                </h2>

                <div class="prose">

                  <p>
                    Your wedding photographs will last much longer than the morning of the ceremony. A thoughtful bridal skin plan focuses on helping your skin appear hydrated, smooth, bright and comfortable—not overwhelming it with aggressive last-minute treatments.
                  </p>

                  <p>
                    Matrix can help Antioch-area brides prepare for:
                  </p>

                </div>

                <ul
                  class="check-list"
                  style="margin:17px 0 28px"
                >
                  <li>Engagement photographs</li>
                  <li>Bridal showers</li>
                  <li>Bachelorette celebrations</li>
                  <li>Rehearsal dinners</li>
                  <li>Wedding-day makeup</li>
                  <li>Honeymoons</li>
                  <li>Post-wedding recovery and self-care</li>
                </ul>

                <div class="prose">

                  <p>
                    The Circadia Luxe Lift Facial may be recommended when visible firming, brightness and refreshed facial appearance are primary goals.
                  </p>

                </div>

                <div
                  class="notice"
                  style="margin:24px 0"
                >

                  <p
                    class="kicker"
                    style="margin-bottom:8px"
                  >
                    Brides: Start Early
                  </p>

                  <p style="margin:0">
                    Text "BRIDAL SKIN" to 262-939-9325 with your wedding date so Matrix can recommend an appropriate starting window.
                  </p>

                </div>

                <a
                  class="button button--teal"
                  href="${LINKS.sms}"
                >
                  Start My Bridal Skin Plan
                </a>

              </div>

            </div>
          </section>

          <section
            class="section section--dark"
            id="matrix-spa-days"
            aria-labelledby="matrix-spa-heading"
          >

            <div
              class="section__inner section__inner--wide"
            >

              <p class="kicker center">
                Gather Your People
              </p>

              <h2
                class="center"
                id="matrix-spa-heading"
              >
                Plan a Facial or Girls' Spa Day Near Antioch
              </h2>

              <p class="muted center">
                Sometimes the goal is firmer, brighter-looking skin. Sometimes the goal is an afternoon that feels special. Matrix can help Antioch-area guests coordinate an individual facial or a small boutique spa-day itinerary based on provider, room and service availability.
              </p>

              <div class="spa-grid">

                <article class="spa-card">

                  <div class="card__rule"></div>

                  <h3>
                    Girls' Glow Day
                  </h3>

                  <p>
                    Plan a spa day for the girls with facial, Head Spa, massage or wellness appointments coordinated around your group's interests.
                  </p>

                </article>

                <article class="spa-card">

                  <div class="card__rule"></div>

                  <h3>
                    Bridal Spa Day
                  </h3>

                  <p>
                    Create a calm pre-wedding beauty day for the bride, bridal party, mothers or close friends before the wedding celebrations begin.
                  </p>

                </article>

                <article class="spa-card">

                  <div class="card__rule"></div>

                  <h3>
                    Mother–Daughter Facial Day
                  </h3>

                  <p>
                    Choose personalized services for each person rather than requiring both guests to receive the same facial.
                  </p>

                </article>

                <article class="spa-card">

                  <div class="card__rule"></div>

                  <h3>
                    Birthday Beauty Day
                  </h3>

                  <p>
                    Celebrate with a memorable experience designed around relaxation, skin care and meaningful time together.
                  </p>

                </article>

                <article class="spa-card">

                  <div class="card__rule"></div>

                  <h3>
                    Facial + Head Spa Day
                  </h3>

                  <p>
                    Pair a professional facial with a
                    <a
                      href="${LINKS.headSpa}"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Japanese-inspired Head Spa
                    </a>
                    for a fuller beauty and relaxation experience near Antioch.
                  </p>

                </article>

                <article class="spa-card">

                  <div class="card__rule"></div>

                  <h3>
                    Solo Self-Care Appointment
                  </h3>

                  <p>
                    No celebration is required. Book Luxe Lift when you want protected time for yourself and a visible skin refresh.
                  </p>

                </article>

              </div>

              <div class="dark-notice">
                Matrix is a boutique appointment-based studio—not a large resort spa or walk-in party venue. Group appointments must be coordinated in advance. Services may be staggered, and availability depends on the number of guests, selected services, providers and rooms available.
              </div>

              <div class="cta-actions">

                ${external(
                  LINKS.sms,
                  "Plan a Girls' or Bridal Spa Day"
                )}

                ${external(
                  LINKS.booking,
                  "Book a Solo Facial",
                  "button button--outline-light"
                )}

              </div>

              <p
                class="center"
                style="margin:0;color:rgba(255,255,255,.42);font-size:.78rem"
              >
                Text "SPA DAY," your preferred date, number of guests and the services you are considering.
              </p>

            </div>
          </section>

          <section
            class="section section--cream"
            aria-labelledby="matrix-location-heading"
          >

            <div
              class="section__inner section__inner--wide"
            >

              <p class="kicker center">
                Where We Are
              </p>

              <h2
                class="center"
                id="matrix-location-heading"
              >
                Professional Facial Care Just North of Antioch, Illinois
              </h2>

              <div class="two-col">

                <div class="prose">

                  <p>
                    Matrix Massage &amp; Bodywork is located in Salem, Wisconsin, just north of the Wisconsin–Illinois border. This gives Antioch-area guests a nearby option for professional Circadia skin care without planning a trip farther into the Chicago suburbs.
                  </p>

                  <p>
                    Guests visit Matrix when they want more than a basic cleanse-and-mask appointment. The Luxe Lift experience includes consultation, visible skin assessment, a structured professional protocol and personalized recommendations based on the client's cosmetic goals and skin response.
                  </p>

                  <p>
                    Whether you are searching for a firming facial near Antioch, preparing for an event, planning a girls' spa day or simply tired of skin that looks dull and depleted, Matrix offers a quiet boutique alternative across the state line.
                  </p>

                  <p>
                    We welcome clients from Antioch, Lake Villa, Lindenhurst, Fox Lake, Spring Grove, Richmond, Twin Lakes, Trevor, Salem and nearby Northern Illinois and Southern Wisconsin communities.
                  </p>

                </div>

                <aside class="location-card">

                  <p class="kicker">
                    Actual Matrix Location
                  </p>

                  <div class="location-card__items">

                    <div>
                      ${icon("pin")}
                      <span>
                        <strong>
                          Matrix Massage &amp; Bodywork
                        </strong>
                        24804 75th St., Salem, WI 53168
                      </span>
                    </div>

                    <a href="${LINKS.phone}">
                      ${icon("phone")}
                      262-939-9325
                    </a>

                    <a href="${LINKS.sms}">
                      ${icon("message")}
                      Text 262-939-9325
                    </a>

                  </div>

                  <div class="location-actions">

                    <a
                      class="button button--teal"
                      href="${LINKS.directionsFromAntioch}"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Start Directions from Antioch
                    </a>

                    <a
                      class="button button--outline-teal"
                      href="${LINKS.directionsFromLocation}"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Directions from My Location
                    </a>

                  </div>

                </aside>

              </div>

            </div>
          </section>

          <section
            class="section"
            id="matrix-directions"
            aria-labelledby="matrix-directions-heading"
          >

            <div
              class="section__inner section__inner--wide center"
            >

              <p class="kicker">
                Getting Here
              </p>

              <h2 id="matrix-directions-heading">
                Directions From Antioch to Matrix Massage &amp; Bodywork
              </h2>

              <p class="muted">
                Matrix Massage &amp; Bodywork is a short drive north of Antioch, just across the Wisconsin border in Salem. Use the live map below for the most accurate route from your particular Antioch starting point.
              </p>

              <div class="map">

                <iframe
                  title="Map and directions from Antioch Illinois to Matrix Massage and Bodywork in Salem Wisconsin"
                  src="${LINKS.mapEmbed}"
                  loading="lazy"
                  allowfullscreen
                  referrerpolicy="no-referrer-when-downgrade"
                ></iframe>

              </div>

              <p class="map-note">

                <a
                  href="${LINKS.directionsFromAntioch}"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open in Google Maps
                </a>

                for turn-by-turn directions from Antioch, IL.

              </p>

              <div class="cta-actions">

                ${external(
                  LINKS.directionsFromAntioch,
                  "Start Directions from Antioch",
                  "button button--teal"
                )}

                ${external(
                  LINKS.directionsFromLocation,
                  "Directions from My Location",
                  "button button--outline-teal"
                )}

              </div>

            </div>
          </section>

          <section
            class="section section--cream"
            aria-labelledby="matrix-why-heading"
          >

            <div
              class="section__inner section__inner--wide"
            >

              <p class="kicker center">
                The Difference
              </p>

              <h2
                class="center"
                id="matrix-why-heading"
              >
                Why Antioch-Area Facial Clients Choose Matrix
              </h2>

              <p class="muted center">
                Professional products matter, but the way a facial is selected and delivered matters too. Matrix combines the Circadia protocol with careful consultation, cosmetic skin observation and a boutique environment where the appointment does not feel rushed or generic.
              </p>

              <ul class="why-grid">
                ${why}
              </ul>

              <blockquote class="pull-quote">
                “Your facial should be chosen for your skin—not simply pulled from a generic menu.”
              </blockquote>

              <div class="center">

                ${external(
                  LINKS.booking,
                  "Book Your Luxe Lift Facial",
                  "button button--teal"
                )}

              </div>

            </div>
          </section>

          <section
            class="section"
            id="matrix-faqs"
            aria-labelledby="matrix-faqs-heading"
          >

            <div
              class="section__inner section__inner--narrow"
            >

              <p class="kicker center">
                Common Questions
              </p>

              <h2
                class="center"
                id="matrix-faqs-heading"
              >
                Frequently Asked Questions About Luxe Lift Facials Near Antioch
              </h2>

              <div class="faq-list">
                ${faqs}
              </div>

            </div>
          </section>

          <section
            class="final"
            aria-labelledby="matrix-final-heading"
          >

            <img
              class="final__image"
              src="${ASSETS.spaDay}"
              loading="lazy"
              alt="Boutique facial and Head Spa day near the Wisconsin Illinois border"
            >

            <p class="eyebrow">
              Ready When You Are
            </p>

            <h2 id="matrix-final-heading">
              Your Brighter, Firmer-Looking Glow Is Just Across the Border
            </h2>

            <div class="prose">

              <p>
                You do not need to drive deep into the suburbs for a professional firming facial. Visit Matrix Massage &amp; Bodywork in Salem for the Circadia Luxe Lift protocol, personalized cosmetic skin care and a quiet boutique experience near Antioch.
              </p>

              <p>
                Book for yourself, prepare for an important event or contact Matrix to begin planning a facial and Head Spa day with people you love.
              </p>

            </div>

            <div
              class="cta-actions"
              style="margin-top:31px"
            >

              ${external(
                LINKS.booking,
                "Book Luxe Lift"
              )}

              ${external(
                LINKS.sms,
                "Text Luxe Lift",
                "button button--outline-light"
              )}

              ${external(
                LINKS.directionsFromAntioch,
                "Directions from Antioch",
                "button button--outline-light"
              )}

            </div>

            <div class="contact-stack">

              <div>
                Matrix Massage &amp; Bodywork
              </div>

              <div>
                24804 75th St., Salem, WI 53168
              </div>

              <a href="${LINKS.phone}">
                262-939-9325
              </a>

            </div>

            <div
              class="prose"
              style="font-size:.88rem"
            >
              Explore
              <a
                href="${LINKS.facials}"
                target="_blank"
                rel="noopener noreferrer"
              >
                every Matrix facial option
              </a>,
              including customized hydration, brightening, clarifying and relaxation-focused services.

              Also explore our
              <a
                href="${LINKS.painRelief}"
                target="_blank"
                rel="noopener noreferrer"
              >
                Advanced Pain Relief Clinic
              </a>
              and
              <a
                href="${LINKS.headSpa}"
                target="_blank"
                rel="noopener noreferrer"
              >
                full-treatment Japanese Head Spa Clinic
              </a>.
            </div>

          </section>

        </main>
      `;
    }
  }

  if (!customElements.get("matrix-facial-landing")) {
    customElements.define(
      "matrix-facial-landing",
      MatrixFacialLanding
    );
  }
})();