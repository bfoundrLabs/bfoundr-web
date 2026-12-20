/* bfoundr: site content.
   Projects are real client work. */
window.BF = window.BF || {};

BF.services = [
  { id:"brand", n:"01", title:"Brand Identity & Creative Design", short:"Identities with a point of view: strategy, naming, logo systems and visual languages built to last.",
    vis:"brand", theme:"orange",
    offers:["Brand strategy","Naming","Logo & identity systems","Visual language","Brand guidelines","Packaging"],
    problem:"Most young businesses look like everyone else in their category, so customers can’t tell them apart, or remember them.",
    helps:"We define what you stand for, then translate it into a distinctive identity that works consistently across every touchpoint, from a business card to a billboard.",
    achieve:"A brand people recognise instantly, trust sooner and choose more often, and a system your team can use with confidence." },
  { id:"web", n:"02", title:"Website Design & Development", short:"Fast, beautiful websites that tell your story and turn visitors into customers.",
    vis:"web", theme:"grey",
    offers:["UX & UI design","Responsive development","CMS & e-commerce","Landing pages","SEO foundations","Performance"],
    problem:"A slow, dated or confusing website quietly loses customers every day, often before they ever contact you.",
    helps:"We design around your audience and goals, then build on modern, maintainable technology that loads fast and is easy for you to update.",
    achieve:"A website that feels premium, ranks better, converts more visitors and grows with your business." },
  { id:"app", n:"03", title:"Mobile Application Development", short:"Native-quality iOS and Android apps, from first prototype to App Store launch.",
    vis:"app", theme:"black",
    offers:["Product discovery","App UX/UI","iOS & Android","Cross-platform builds","APIs & backends","Launch & support"],
    problem:"Great app ideas stall between concept and launch: too expensive, too slow, or built without the user in mind.",
    helps:"We validate the idea, prototype quickly, and ship a polished app in focused releases, so you learn from real users early.",
    achieve:"An app your customers actually keep on their home screen, and a clear roadmap for what comes next." },
  { id:"marketing", n:"04", title:"Digital Marketing", short:"Campaigns, content and performance marketing that put your brand in front of the right people.",
    vis:"growth", theme:"white",
    offers:["Social media strategy","Paid advertising","SEO & content","Email marketing","Analytics","Campaign planning"],
    problem:"Spending on marketing without a clear strategy or measurement means guessing and wasting budget.",
    helps:"We build a plan around your audience, create content worth engaging with and track every channel so the budget goes where it works.",
    achieve:"Steady, measurable growth in reach, leads and sales, with reporting you can actually understand." },
  { id:"software", n:"05", title:"Software & Technology Solutions", short:"Custom platforms, dashboards and integrations that make your business run better.",
    vis:"code", theme:"grey",
    offers:["Custom web platforms","Dashboards & portals","Automation","Integrations & APIs","Cloud infrastructure","Technical consulting"],
    problem:"Spreadsheets, manual work and disconnected tools slow teams down and make growth painful.",
    helps:"We map how your business really works and build reliable software that removes friction, connects your tools and scales with you.",
    achieve:"Hours saved every week, fewer errors and the infrastructure to grow without rebuilding." },
  { id:"content", n:"06", title:"Creative Content & Media", short:"Photography, video, motion and copy that make people stop scrolling.",
    vis:"media", theme:"orange",
    offers:["Photography","Video production","Motion graphics","Copywriting","Social content","Art direction"],
    problem:"Generic stock imagery and inconsistent content make even good brands feel forgettable.",
    helps:"We plan, shoot, edit and write original content shaped around your brand voice, built for the platforms your audience uses.",
    achieve:"A library of on-brand content that builds recognition, drives engagement and keeps your channels alive." },
  { id:"growth", n:"07", title:"Business & Digital Growth Solutions", short:"Strategy and digital transformation for founders ready to scale beyond borders.",
    vis:"dash", theme:"black",
    offers:["Business strategy","Go-to-market planning","Digital transformation","Startup launch support","Market expansion","Growth advisory"],
    problem:"Founders often have the idea and the drive, but not the roadmap, the tools or the partners to scale.",
    helps:"We combine strategy, design and technology into a single growth plan, then stay alongside you as you execute it.",
    achieve:"A clear path from idea to launch to international growth, with a partner invested in the long term." }
];

BF.projects = [
  { id:"parcelbuddy", title:"ParcelBuddy", cat:"Mobile App", year:"2026", vis:"shot", img:"parcelbuddy", theme:"orange", mCap:"Mobile app · Home", shotNote:"Website screenshot of parcelbuddy.lk and the home screen of the ParcelBuddy mobile app, November 2026.", appSmall:"Your delivery", appBig:"Colombo → Kandy",
    url:"https://parcelbuddy.lk", urlLabel:"parcelbuddy.lk",
    sub:"Peer-to-peer parcel delivery across Sri Lanka: a web platform plus iOS and Android apps.",
    services:"Product Design, Web Platform, iOS & Android Apps", sector:"Logistics · Sri Lanka",
    challenge:"Sending a parcel across Sri Lanka usually means courier counters, fixed routes and fees. Meanwhile thousands of people travel between the same towns every day with space in their bags.",
    concept:"“Travel. Deliver. Earn.” Match people who need to send something with verified travellers already going that way, and let the traveller keep the whole reward, with zero platform commission.",
    execution:"A web platform and mobile apps on Google Play and the App Store covering the full journey: send a parcel, find deliveries, become a courier, verify identity, track, and hand over safely with a secure PIN. Contact details stay private until a sender and courier are matched.",
    outcome:"ParcelBuddy is live at parcelbuddy.lk and in both app stores, offering personal delivery “from Colombo to Kandy, Galle to Jaffna.”",
    metrics:[["0%","Platform commission"],["100%","Of the reward kept by the courier"],["2","App stores: iOS & Android"]] },

  { id:"onecard", title:"onecard.", cat:"Digital Product", year:"2026", vis:"shot", img:"onecard", theme:"black",
    gallery:{
      apps:[["onecard-app-1","Customer app · Home"],["onecard-app-2","Customer app · Membership card"],["onecard-app-3","Customer app · Rewards"],["onecard-app-4","Shop app · Today dashboard"],["onecard-app-5","Shop app · Till connection"]],
      pages:[["onecard-d","Home"],["onecard-shops-d","For shops"],["onecard-pos-d","POS integration guide"]],
      note:"App screens show demonstration data (Brew & Co., customer “Nimal Perera”). No real customer data is shown. Website screenshots of onecardplus.com (UK edition), December 2026."
    },
    url:"https://www.onecardplus.com", urlLabel:"onecardplus.com",
    sub:"One loyalty card for every local shop, in the UK and Sri Lanka.",
    services:"Product Design, Customer & Shop Apps, POS API, Website", sector:"Retail & Loyalty · UK & Sri Lanka",
    challenge:"Big chains have loyalty apps and data teams. Independent cafés, bakeries, barbers and corner shops have a paper stamp card, and customers carry a wallet full of them, or a phone full of single-shop apps.",
    concept:"One card, many shops. Customers carry a single digital membership card; every shop runs its own private scheme on top of it, with its own earning rule, its own rewards and its own customers. Nothing is pooled and no shop sees another’s data.",
    execution:"Two apps from one Flutter codebase (onecard. for customers and onecard. Shop for owners and staff) on iPhone and Android, backed by a TypeScript API (Node.js, Fastify, MongoDB) with an append-only points ledger. Tills connect through a documented POS API: the till sends the sale, staff scan the card, and nobody types the amount. Or staff simply scan the card with a phone.",
    outcome:"A complete loyalty platform for local shops in the UK and Sri Lanka: SMS sign-in with a mobile number and a one-time code, three ways for a till to join, and a full handbook and API reference for till suppliers.",
    metrics:[["1","Card for every onecard. shop"],["110","Documented API operations"],["2","Countries: UK & Sri Lanka"],["Free","For customers, always"]] },

  { id:"spicylon", title:"Spicylon", cat:"E-commerce", year:"2026", vis:"shot", img:"spicylon", theme:"grey", hd:"Real spice. <em>Remarkable</em> flavour.",
    url:"https://spicylon.com", urlLabel:"spicylon.com",
    sub:"A global online store taking authentic Ceylon spices from Sri Lanka to the UAE and Arab markets, Switzerland and the UK.",
    services:"E-commerce Website, Product Presentation, Payments", sector:"Food & Export · UAE, Switzerland, UK & Sri Lanka",
    challenge:"Ceylon spices are among the best in the world, but Sri Lankan producers rarely reach international buyers directly, and online, quality is hard to prove.",
    concept:"Let the product lead. A calm, premium store where single-origin spices and gift boxes are presented with the care of a speciality brand, and trust is built through certification and clear policies.",
    execution:"A full e-commerce experience: spice and gift-box catalogue, product pages, cart and accounts, card and Apple Pay payments, worldwide delivery, Q&A, returns policy, newsletter and WhatsApp support, serving a business that operates from both Jaffna and Switzerland.",
    outcome:"Spicylon is live at spicylon.com, presenting ISO 22000, GMP and HACCP-certified Ceylon spices to customers worldwide.",
    metrics:[["Worldwide","Delivery"],["3","Food-safety certifications shown"],["4","Markets: UAE, Switzerland, UK & Sri Lanka"]] },

  { id:"optimrental", title:"Optimrental", cat:"Website", year:"2026", vis:"shot", img:"optimrental", theme:"black", hd:"Swiss <em>premium</em> service.",
    shotNote:"Screenshots of optimrental.ch (English version), November 2026.",
    url:"https://optimrental.ch", urlLabel:"optimrental.ch",
    sub:"Premium car rental and shuttle services across Switzerland, with online booking in German and English.",
    services:"Website Design & Development, Fleet Showcase, Online Booking", sector:"Mobility & Rental · Switzerland",
    challenge:"Renting a vehicle or booking a transfer in Switzerland should feel as precise as the country itself, but small rental firms often rely on phone calls and email, with no clear view of the fleet, prices or availability.",
    concept:"“Experience precision and luxury.” A bold, premium website that puts the fleet front and centre and turns browsing into a booking in seconds.",
    execution:"A bilingual German and English site with three service lines (standard rental, airport shuttle and premium chauffeur), a complete fleet showcase with photo galleries and full specifications (seats, transmission, fuel, year, winter readiness), and a booking flow that calculates the total as you choose a vehicle and duration.",
    outcome:"Optimrental is live at optimrental.ch, serving Zürich, Basel, Geneva, Bern, Lugano and St. Moritz, with eight vehicles bookable online, from compact cars to a VIP shuttle.",
    metrics:[["3","Services: rental, shuttle & chauffeur"],["8","Vehicles bookable online"],["6","Swiss cities served"],["2","Languages: German & English"]] }
];




