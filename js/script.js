const destinations = [
  { id: "raigad", name: "Raigad", location: "Maharashtra", category: "Adventure", budget: 9500, image: "photo-1464822759023-fed622ff2c3b", imageAlt: "Fort and mountain landscape in the Western Ghats", description: "Follow the trails and stories of Shivaji Maharaj’s hilltop capital, surrounded by the Sahyadri range.", attractions: ["Raigad Fort", "Pachad village", "Takmak Tok viewpoint"], bestFor: "Fort walks, history and mountain scenery" },
  { id: "goa", name: "Goa", location: "India’s west coast", category: "Beach", budget: 14500, image: "photo-1512343879784-a960bf40e7f2", imageAlt: "Palm-fringed tropical beach in Goa", description: "A happy mix of beach days, Portuguese-era streets, lively markets and unhurried seafood lunches.", attractions: ["Fontainhas Latin Quarter", "Dudhsagar Falls", "Palolem Beach"], bestFor: "Beach time, food and easy-going days" },
  { id: "manali", name: "Manali", location: "Himachal Pradesh", category: "Adventure", budget: 18500, image: "photo-1501785888041-af3ef285b470", imageAlt: "Mountain valley and alpine lake near Manali", description: "Breathe in pine-scented air, wander old mountain lanes and find your own view of the Himalayas.", attractions: ["Solang Valley", "Old Manali", "Hidimba Devi Temple"], bestFor: "Mountain escapes, walks and adventure" },
  { id: "kashmir", name: "Kashmir", location: "Jammu and Kashmir", category: "Nature", budget: 26500, image: "photo-1470770841072-f978cf4d019e", imageAlt: "Mountain lake framed by green Himalayan peaks", description: "Glide across Dal Lake, find quiet gardens and take in the wide-open beauty of the Kashmir Valley.", attractions: ["Dal Lake", "Mughal Gardens", "Gulmarg"], bestFor: "Scenic landscapes and slow journeys" },
  { id: "ladakh", name: "Ladakh", location: "Ladakh, India", category: "Adventure", budget: 34000, image: "photo-1500534623283-312aade485b7", imageAlt: "High-altitude Himalayan landscape beneath a clear sky", description: "Cross high mountain passes, meet welcoming communities and discover a landscape unlike anywhere else.", attractions: ["Pangong Tso", "Thiksey Monastery", "Khardung La"], bestFor: "Road trips, culture and high-altitude views" },
  { id: "kerala", name: "Kerala", location: "South India", category: "Nature", budget: 22000, image: "photo-1602216056096-3b40cc0c9944", imageAlt: "Traditional houseboat on Kerala backwaters", description: "Drift through palm-lined backwaters, taste the spice coast and settle into Kerala’s gentler rhythm.", attractions: ["Alleppey backwaters", "Fort Kochi", "Periyar"], bestFor: "Backwaters, food and green escapes" },
  { id: "jaipur", name: "Jaipur", location: "Rajasthan", category: "Heritage", budget: 12500, image: "photo-1599661046827-dacff0c0f09a", imageAlt: "Hawa Mahal palace facade in Jaipur", description: "Follow rose-coloured lanes to grand forts, artisan workshops and the irresistible flavours of Rajasthan.", attractions: ["Amber Fort", "Hawa Mahal", "City Palace"], bestFor: "Architecture, markets and local food" },
  { id: "udaipur", name: "Udaipur", location: "Rajasthan", category: "Heritage", budget: 15500, image: "photo-1564013799919-ab600027ffc6", imageAlt: "Udaipur lakeside palace and city at sunset", description: "Take the long way around the lake, wander whitewashed streets and catch the city in golden light.", attractions: ["Lake Pichola", "City Palace", "Bagore Ki Haveli"], bestFor: "Lakeside stays, palaces and romance" },
  { id: "rishikesh", name: "Rishikesh", location: "Uttarakhand", category: "Adventure", budget: 10500, image: "photo-1500534314209-a25ddb2bd429", imageAlt: "Riverside mountain scenery in Uttarakhand", description: "Start the day by the Ganga, then choose between forest trails, rafting and a restorative yoga class.", attractions: ["Laxman Jhula", "Ganga Aarti", "Neer Garh Waterfall"], bestFor: "River adventures and wellness" },
  { id: "shimla", name: "Shimla", location: "Himachal Pradesh", category: "Nature", budget: 14000, image: "photo-1519681393784-d120267933ba", imageAlt: "Snow-capped Himalayan peaks and mountain town", description: "Ride the toy train, stroll the Ridge and trade city noise for crisp air and forested hills.", attractions: ["The Ridge", "Kufri", "Kalka–Shimla Railway"], bestFor: "Mountain walks and heritage charm" },
  { id: "darjeeling", name: "Darjeeling", location: "West Bengal", category: "Nature", budget: 16500, image: "photo-1544735716-392fe2489ffa", imageAlt: "Darjeeling tea hills with Himalayan mountain views", description: "Watch first light touch Kanchenjunga, ride the toy train and sip tea among the hills.", attractions: ["Tiger Hill", "Batasia Loop", "Happy Valley Tea Estate"], bestFor: "Tea gardens, mountain views and rail journeys" },
  { id: "meghalaya", name: "Meghalaya", location: "Northeast India", category: "Nature", budget: 24000, image: "photo-1511497584788-876760111969", imageAlt: "Lush forest and waterfall scenery in Meghalaya", description: "Walk across living root bridges, find hidden waterfalls and explore the green heart of the northeast.", attractions: ["Living Root Bridges", "Nohkalikai Falls", "Dawki River"], bestFor: "Waterfalls, forests and living culture" },
  { id: "andaman", name: "Andaman Islands", location: "Andaman and Nicobar Islands", category: "Beach", budget: 32500, image: "photo-1519046904884-53103b34b206", imageAlt: "Clear turquoise water and tropical beach in the Andaman Islands", description: "Take a boat to clear-water coves, snorkel coral reefs and spend your evenings by the sea.", attractions: ["Havelock Island", "Radhanagar Beach", "Cellular Jail"], bestFor: "Island time, snorkelling and beaches" },
  { id: "varanasi", name: "Varanasi", location: "Uttar Pradesh", category: "Culture", budget: 9800, image: "photo-1561361513-2d000a50f0dc", imageAlt: "Historic ghats and temples beside the River Ganges in Varanasi", description: "See the city wake on the ghats, explore ancient lanes and experience a place rich with living tradition.", attractions: ["Dashashwamedh Ghat", "Kashi Vishwanath Temple", "Sarnath"], bestFor: "Culture, history and riverfront experiences" },
  { id: "munnar", name: "Munnar", location: "Kerala", category: "Nature", budget: 17500, image: "photo-1593693397690-362cb9666fc2", imageAlt: "Rolling green tea plantations across Munnar hills", description: "Wander misty tea hills, meet local growers and wake to the cool air of the Western Ghats.", attractions: ["Eravikulam National Park", "Tea Museum", "Mattupetty Dam"], bestFor: "Tea country, gentle hikes and fresh air" }
].map((destination) => ({ ...destination, imageUrl: `https://images.unsplash.com/${destination.image}?auto=format&fit=crop&w=1000&q=80` }));

const packages = [
  { id: "raigad-trail", name: "Sahyadri Fort Trail", destinationId: "raigad", nights: 2, price: 9500, image: "photo-1464822759023-fed622ff2c3b", description: "A rewarding fort escape with guided walks and time to take in the mountain views.", attractions: ["Raigad Fort", "Pachad village", "Sahyadri sunset point"], hotel: "2 nights in a comfortable heritage-style homestay with breakfast.", transport: "Return private transfers from Mumbai and local sightseeing." },
  { id: "goa-slow", name: "Goa, At Your Own Pace", destinationId: "goa", nights: 4, price: 18500, image: "photo-1512343879784-a960bf40e7f2", description: "A laid-back coastal break with old-quarter walks and plenty of time by the water.", attractions: ["Fontainhas walk", "South Goa beaches", "Spice garden visit"], hotel: "4 nights in a boutique stay with breakfast.", transport: "Airport transfers and an air-conditioned car for sightseeing." },
  { id: "manali-mountain", name: "Manali Mountain Days", destinationId: "manali", nights: 5, price: 22900, image: "photo-1501785888041-af3ef285b470", description: "Pine forests, café afternoons and a guided day out in the high mountain scenery.", attractions: ["Solang Valley", "Old Manali", "Hidimba Temple"], hotel: "5 nights at a mountain-view hotel with breakfast and dinner.", transport: "Volvo transfers from Delhi and local sightseeing by private car." },
  { id: "kashmir-valley", name: "Kashmir Valley Unwind", destinationId: "kashmir", nights: 6, price: 38900, image: "photo-1470770841072-f978cf4d019e", description: "A gentle valley journey pairing gardens, a lake stay and mountain scenery.", attractions: ["Dal Lake shikara ride", "Gulmarg", "Mughal Gardens"], hotel: "4 hotel nights and 2 nights in a Srinagar houseboat, breakfast included.", transport: "Airport pick-up and private transfers between destinations." },
  { id: "ladakh-road", name: "Ladakh: Roads Less Ordinary", destinationId: "ladakh", nights: 7, price: 52900, image: "photo-1500534623283-312aade485b7", description: "A carefully paced high-altitude road trip through monasteries, valleys and lakes.", attractions: ["Pangong Tso", "Thiksey Monastery", "Nubra Valley"], hotel: "7 nights in selected hotels and guesthouses with breakfast.", transport: "Leh airport transfers and dedicated SUV for the itinerary." },
  { id: "kerala-backwaters", name: "Kerala Backwater Days", destinationId: "kerala", nights: 5, price: 27900, image: "photo-1602216056096-3b40cc0c9944", description: "Pair the spice-scented streets of Kochi with a restful backwater cruise.", attractions: ["Fort Kochi", "Alleppey houseboat", "Local spice experience"], hotel: "3 hotel nights and 1 night on a private houseboat, meals included on board.", transport: "Airport transfers and private air-conditioned car for transfers." },
  { id: "jaipur-colours", name: "Jaipur in Full Colour", destinationId: "jaipur", nights: 3, price: 15900, image: "photo-1599661046827-dacff0c0f09a", description: "Discover Jaipur’s royal landmarks, bustling bazaars and favourite local flavours.", attractions: ["Amber Fort", "Hawa Mahal", "City Palace"], hotel: "3 nights at a heritage-inspired hotel with breakfast.", transport: "Jaipur airport or station transfers and private sightseeing car." },
  { id: "udaipur-lakes", name: "Udaipur Lakeside Escape", destinationId: "udaipur", nights: 3, price: 19800, image: "photo-1564013799919-ab600027ffc6", description: "Slow down by the water with palace visits and an evening boat ride.", attractions: ["Lake Pichola boat ride", "City Palace", "Bagore Ki Haveli"], hotel: "3 nights in a lakeside boutique hotel with breakfast.", transport: "Station or airport transfers and local private transfers." },
  { id: "rishikesh-reset", name: "Rishikesh River Reset", destinationId: "rishikesh", nights: 3, price: 14900, image: "photo-1500534314209-a25ddb2bd429", description: "A refreshing mix of riverside calm, yoga and an optional rafting adventure.", attractions: ["Ganga Aarti", "Guided yoga session", "Neer Garh Waterfall"], hotel: "3 nights at a riverside retreat with breakfast.", transport: "Return transfers from Dehradun and local sightseeing." },
  { id: "shimla-rail", name: "Shimla by Toy Train", destinationId: "shimla", nights: 4, price: 20900, image: "photo-1519681393784-d120267933ba", description: "Take the scenic rail route, stroll the hill town and enjoy an easy mountain break.", attractions: ["Kalka–Shimla toy train", "The Ridge", "Kufri"], hotel: "4 nights at a cosy hill hotel with breakfast and dinner.", transport: "Chandigarh transfers, toy train tickets and local car." },
  { id: "darjeeling-tea", name: "Darjeeling Tea & Sunrise", destinationId: "darjeeling", nights: 4, price: 23500, image: "photo-1544735716-392fe2489ffa", description: "A hillside stay with an early Tiger Hill start, tea stories and a toy train ride.", attractions: ["Tiger Hill sunrise", "Tea estate visit", "Batasia Loop"], hotel: "4 nights in a heritage-style hotel with breakfast.", transport: "Bagdogra transfers and local car for sightseeing." },
  { id: "meghalaya-green", name: "Meghalaya: Living Landscapes", destinationId: "meghalaya", nights: 6, price: 32900, image: "photo-1511497584788-876760111969", description: "Waterfalls, root bridges and clear rivers in a journey through the Khasi hills.", attractions: ["Living Root Bridge", "Nohkalikai Falls", "Dawki River"], hotel: "6 nights across selected guesthouses and boutique stays with breakfast.", transport: "Guwahati transfers and dedicated vehicle for the full route." },
  { id: "andaman-island", name: "Andaman Island Blue", destinationId: "andaman", nights: 5, price: 45900, image: "photo-1519046904884-53103b34b206", description: "Island-hop for calm beaches, reef time and a thoughtful introduction to local history.", attractions: ["Radhanagar Beach", "Cellular Jail", "Snorkelling experience"], hotel: "5 nights in selected island resorts with breakfast.", transport: "Airport and ferry transfers between Port Blair and Havelock." },
  { id: "varanasi-ghats", name: "Varanasi: River & Ritual", destinationId: "varanasi", nights: 2, price: 12900, image: "photo-1561361513-2d000a50f0dc", description: "A guided introduction to Varanasi’s riverfront, historic lanes and living traditions.", attractions: ["Sunrise boat ride", "Evening Ganga Aarti", "Sarnath"], hotel: "2 nights at a comfortable central hotel with breakfast.", transport: "Airport or station transfers and local guided sightseeing." },
  { id: "munnar-tea", name: "Munnar Mist & Tea", destinationId: "munnar", nights: 4, price: 21900, image: "photo-1593693397690-362cb9666fc2", description: "Follow the winding roads into tea country for fresh air, gentle hikes and big views.", attractions: ["Eravikulam National Park", "Tea Museum", "Mattupetty Dam"], hotel: "4 nights in a plantation-side resort with breakfast.", transport: "Return transfers from Kochi and private car for local sightseeing." }
].map((travelPackage) => ({ ...travelPackage, imageUrl: `https://images.unsplash.com/${travelPackage.image}?auto=format&fit=crop&w=1000&q=80` }));

const currency = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
const getDestination = (id) => destinations.find((destination) => destination.id === id);
const getPackage = (id) => packages.find((travelPackage) => travelPackage.id === id);
const getDurationLabel = (nights) => `${nights} night${nights === 1 ? "" : "s"} · ${nights + 1} days`;

function destinationCard(destination, compact = false) {
  return `<div class="${compact ? "col-sm-6 col-lg-4" : "col-sm-6 col-lg-4 col-xl-4"}"><article class="destination-card">
    <button class="card-image-button" type="button" data-action="destination-details" data-id="${destination.id}" aria-label="Explore ${destination.name}">
      <img src="${destination.imageUrl}" alt="${destination.imageAlt}" ${compact ? "" : 'loading="lazy"'}><span class="category-pill">${destination.category}</span><span class="image-arrow"><i class="bi bi-arrow-up-right"></i></span>
    </button>
    <div class="destination-card-body"><div class="card-location"><i class="bi bi-geo-alt"></i> ${destination.location}</div><h3><button class="card-title-button" type="button" data-action="destination-details" data-id="${destination.id}">${destination.name}</button></h3><p>${destination.description}</p><div class="card-footer-line"><span>From <strong>${currency.format(destination.budget)}</strong><small> / person</small></span><button class="text-link" type="button" data-action="destination-details" data-id="${destination.id}">Explore <i class="bi bi-arrow-right"></i></button></div></div>
  </article></div>`;
}

function packageCard(travelPackage, compact = false) {
  const destination = getDestination(travelPackage.destinationId);
  return `<div class="${compact ? "col-sm-6 col-lg-4" : "col-sm-6 col-lg-4 col-xl-4"}"><article class="package-card">
    <button class="package-image-button" type="button" data-action="package-details" data-id="${travelPackage.id}" aria-label="View ${travelPackage.name} details"><img src="${travelPackage.imageUrl}" alt="${travelPackage.name} in ${destination.name}" ${compact ? "" : 'loading="lazy"'}><span class="duration-pill"><i class="bi bi-clock"></i> ${getDurationLabel(travelPackage.nights)}</span></button>
    <div class="package-card-body"><div class="card-location"><i class="bi bi-geo-alt"></i> ${destination.name}, ${destination.location}</div><h3><button class="card-title-button" type="button" data-action="package-details" data-id="${travelPackage.id}">${travelPackage.name}</button></h3><p>${travelPackage.description}</p><div class="package-highlights"><span><i class="bi bi-building"></i> Stay included</span><span><i class="bi bi-car-front"></i> Transfers</span></div><div class="card-footer-line"><span>Indicative <strong>${currency.format(travelPackage.price)}</strong><small> / person</small></span><button class="btn btn-primary btn-sm rounded-pill px-3" type="button" data-action="book-package" data-id="${travelPackage.id}">Book now</button></div><button class="package-details-link" type="button" data-action="package-details" data-id="${travelPackage.id}">See itinerary & inclusions <i class="bi bi-arrow-right"></i></button></div>
  </article></div>`;
}

function renderDestinations(list, target) {
  if (!target) return;
  target.innerHTML = list.map((destination) => destinationCard(destination)).join("");
}

function renderPackages(list, target) {
  if (!target) return;
  target.innerHTML = list.map((travelPackage) => packageCard(travelPackage)).join("");
}

function renderListings() {
  const destinationGrid = document.getElementById("destinationsGrid");
  if (destinationGrid) {
    const search = document.getElementById("destinationSearch").value.trim().toLowerCase();
    const category = document.getElementById("destinationCategory").value;
    const filtered = destinations.filter((destination) => {
      const matchesSearch = `${destination.name} ${destination.location} ${destination.description}`.toLowerCase().includes(search);
      return matchesSearch && (!category || destination.category === category);
    });
    renderDestinations(filtered, destinationGrid);
    document.getElementById("destinationCount").textContent = `${filtered.length} ${filtered.length === 1 ? "place" : "places"}`;
    document.getElementById("destinationEmpty").classList.toggle("d-none", filtered.length !== 0);
  }

  const packageGrid = document.getElementById("packagesGrid");
  if (packageGrid) {
    const search = document.getElementById("packageSearch").value.trim().toLowerCase();
    const maxPrice = Number(document.getElementById("priceFilter").value) || Infinity;
    const duration = document.getElementById("durationFilter").value;
    const sort = document.getElementById("packageSort").value;
    let filtered = packages.filter((travelPackage) => {
      const destination = getDestination(travelPackage.destinationId);
      const matchesSearch = `${travelPackage.name} ${destination.name} ${destination.location} ${travelPackage.description}`.toLowerCase().includes(search);
      const matchesDuration = !duration || (duration === "short" && travelPackage.nights <= 3) || (duration === "medium" && travelPackage.nights >= 4 && travelPackage.nights <= 6) || (duration === "long" && travelPackage.nights >= 7);
      return matchesSearch && travelPackage.price <= maxPrice && matchesDuration;
    });
    if (sort === "low") filtered = filtered.slice().sort((a, b) => a.price - b.price);
    if (sort === "high") filtered = filtered.slice().sort((a, b) => b.price - a.price);
    renderPackages(filtered, packageGrid);
    document.getElementById("packageCount").textContent = `${filtered.length} ${filtered.length === 1 ? "trip" : "trips"}`;
    document.getElementById("packageEmpty").classList.toggle("d-none", filtered.length !== 0);
  }
}

function bookingFields(prefix) {
  const destinationOptions = destinations.map((destination) => `<option value="${destination.id}">${destination.name} — ${destination.location}</option>`).join("");
  const packageOptions = packages.map((travelPackage) => `<option value="${travelPackage.id}">${travelPackage.name} · ${currency.format(travelPackage.price)} / person</option>`).join("");
  return `<div class="booking-success alert alert-success d-none" role="status"><i class="bi bi-check-circle-fill me-2"></i><span>Thanks! Your trip details look good. This demo does not send enquiries yet—email <a href="mailto:hello@govibez.in">hello@govibez.in</a> to complete your booking.</span></div>
    <form class="booking-form needs-validation" novalidate>
      <div class="row g-3">
        <div class="col-md-6"><label class="form-label" for="${prefix}-name">Full name <span class="required-mark">*</span></label><input class="form-control" id="${prefix}-name" name="name" type="text" autocomplete="name" placeholder="Your name" required><div class="invalid-feedback">Please enter your name.</div></div>
        <div class="col-md-6"><label class="form-label" for="${prefix}-email">Email address <span class="required-mark">*</span></label><input class="form-control" id="${prefix}-email" name="email" type="email" autocomplete="email" placeholder="you@example.com" required><div class="invalid-feedback">Please enter a valid email address.</div></div>
        <div class="col-md-6"><label class="form-label" for="${prefix}-mobile">Mobile number <span class="required-mark">*</span></label><input class="form-control" id="${prefix}-mobile" name="mobile" type="tel" autocomplete="tel" inputmode="tel" maxlength="20" placeholder="+91 98765 43210" required><div class="invalid-feedback">Enter a valid phone number with 10–15 digits and no letters.</div></div>
        <div class="col-md-6"><label class="form-label" for="${prefix}-travellers">Number of travellers <span class="required-mark">*</span></label><select class="form-select" id="${prefix}-travellers" name="travellers" required><option value="">Select travellers</option>${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((count) => `<option value="${count}">${count}${count === 10 ? "+" : ""} traveller${count === 1 ? "" : "s"}</option>`).join("")}</select><div class="invalid-feedback">Please select the number of travellers.</div></div>
        <div class="col-md-6"><label class="form-label" for="${prefix}-destination">Destination <span class="required-mark">*</span></label><select class="form-select booking-destination" id="${prefix}-destination" name="destination" required><option value="">Choose a destination</option>${destinationOptions}</select><div class="invalid-feedback">Please choose a destination.</div></div>
        <div class="col-md-6"><label class="form-label" for="${prefix}-package">Select package</label><select class="form-select booking-package" id="${prefix}-package" name="package"><option value="">I’m flexible</option>${packageOptions}</select></div>
        <div class="col-md-6"><label class="form-label" for="${prefix}-date">Travel date <span class="required-mark">*</span></label><input class="form-control travel-date" id="${prefix}-date" name="travelDate" type="date" required><div class="invalid-feedback">Please choose a travel date.</div></div>
        <div class="col-12"><label class="form-label" for="${prefix}-requirements">Special requirements <span class="text-muted fw-normal">(optional)</span></label><textarea class="form-control" id="${prefix}-requirements" name="requirements" rows="3" placeholder="Tell us about your plans, preferences or accessibility needs"></textarea></div>
        <div class="col-12"><button class="btn btn-primary rounded-pill px-4" type="submit">Send trip enquiry <i class="bi bi-arrow-right ms-2"></i></button><p class="form-footnote mb-0">No payment is taken here. We’ll confirm availability and final pricing with you.</p></div>
      </div>
    </form>`;
}

function addSharedModals() {
  if (!document.getElementById("detailModal")) {
    document.body.insertAdjacentHTML("beforeend", `<div class="modal fade" id="detailModal" tabindex="-1" aria-labelledby="detailModalTitle" aria-hidden="true"><div class="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable"><div class="modal-content detail-modal-content"><div class="modal-header border-0"><span class="eyebrow modal-eyebrow">GoVibez guide</span><button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button></div><div class="modal-body pt-0" id="detailModalBody"></div></div></div></div>`);
  }
  if (!document.getElementById("bookingModal")) {
    document.body.insertAdjacentHTML("beforeend", `<div class="modal fade" id="bookingModal" tabindex="-1" aria-labelledby="bookingModalTitle" aria-hidden="true"><div class="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable"><div class="modal-content booking-modal-content"><div class="modal-header"><div><span class="eyebrow">Your next trip</span><h2 class="modal-title fs-4 mt-1" id="bookingModalTitle">Let’s make a plan</h2></div><button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button></div><div class="modal-body" id="bookingModalBody">${bookingFields("modal-booking")}</div></div></div></div>`);
  }
}

function showDestination(destination) {
  const relatedPackages = packages.filter((travelPackage) => travelPackage.destinationId === destination.id);
  const modalBody = document.getElementById("detailModalBody");
  modalBody.innerHTML = `<img class="detail-hero-image" src="${destination.imageUrl.replace("w=1000", "w=1400")}" alt="${destination.imageAlt}"><div class="detail-content"><div class="card-location"><i class="bi bi-geo-alt"></i> ${destination.location} <span class="category-pill category-pill-inline">${destination.category}</span></div><h2 id="detailModalTitle">${destination.name}</h2><p class="detail-description">${destination.description}</p><div class="detail-info-grid"><div><small>Estimated trip budget</small><strong>From ${currency.format(destination.budget)} / person</strong></div><div><small>Great for</small><strong>${destination.bestFor}</strong></div></div><h3 class="detail-subheading">Worth making time for</h3><div class="attraction-list">${destination.attractions.map((attraction) => `<span><i class="bi bi-check2-circle"></i>${attraction}</span>`).join("")}</div><h3 class="detail-subheading">A trip to get you started</h3><div class="related-package-list">${relatedPackages.map((travelPackage) => `<div class="related-package"><span><strong>${travelPackage.name}</strong><small>${getDurationLabel(travelPackage.nights)} · Indicative ${currency.format(travelPackage.price)} / person</small></span><button type="button" class="btn btn-primary btn-sm rounded-pill px-3" data-action="book-package" data-id="${travelPackage.id}">Book now</button></div>`).join("")}</div><button type="button" class="btn btn-outline-dark rounded-pill px-4 mt-3" data-action="book-destination" data-id="${destination.id}">Plan this destination <i class="bi bi-arrow-right ms-2"></i></button></div>`;
  bootstrap.Modal.getOrCreateInstance(document.getElementById("detailModal")).show();
}

function showPackage(travelPackage) {
  const destination = getDestination(travelPackage.destinationId);
  const modalBody = document.getElementById("detailModalBody");
  modalBody.innerHTML = `<img class="detail-hero-image" src="${travelPackage.imageUrl.replace("w=1000", "w=1400")}" alt="${travelPackage.name} in ${destination.name}"><div class="detail-content"><div class="card-location"><i class="bi bi-geo-alt"></i> ${destination.name}, ${destination.location}</div><h2 id="detailModalTitle">${travelPackage.name}</h2><p class="detail-description">${travelPackage.description}</p><div class="detail-info-grid"><div><small>Duration</small><strong>${getDurationLabel(travelPackage.nights)}</strong></div><div><small>Indicative price per person</small><strong>${currency.format(travelPackage.price)}</strong></div></div><h3 class="detail-subheading">Main attractions</h3><div class="attraction-list">${travelPackage.attractions.map((attraction) => `<span><i class="bi bi-check2-circle"></i>${attraction}</span>`).join("")}</div><div class="inclusion-box"><h3><i class="bi bi-building me-2"></i>Stay</h3><p>${travelPackage.hotel}</p><h3><i class="bi bi-car-front me-2"></i>Getting around</h3><p>${travelPackage.transport}</p></div><p class="pricing-note mt-3"><i class="bi bi-info-circle me-2"></i>Indicative price only. Availability and final pricing are confirmed before booking.</p><button type="button" class="btn btn-primary rounded-pill px-4 mt-2" data-action="book-package" data-id="${travelPackage.id}">Book this trip <i class="bi bi-arrow-right ms-2"></i></button></div>`;
  bootstrap.Modal.getOrCreateInstance(document.getElementById("detailModal")).show();
}

function openBooking(destinationId = "", packageId = "") {
  const modal = document.getElementById("bookingModal");
  const form = modal.querySelector(".booking-form");
  form.reset();
  form.classList.remove("was-validated");
  modal.querySelector(".booking-success").classList.add("d-none");
  const destinationSelect = modal.querySelector(".booking-destination");
  const packageSelect = modal.querySelector(".booking-package");
  if (packageId) {
    const travelPackage = getPackage(packageId);
    destinationId = travelPackage ? travelPackage.destinationId : destinationId;
  }
  destinationSelect.value = destinationId || "";
  packageSelect.value = packageId || "";
  filterPackagesForDestination(destinationSelect, packageSelect);
  const dateInput = modal.querySelector(".travel-date");
  dateInput.min = new Date().toISOString().slice(0, 10);
  bootstrap.Modal.getOrCreateInstance(modal).show();
}

function filterPackagesForDestination(destinationSelect, packageSelect) {
  const selectedPackage = getPackage(packageSelect.value);
  if (selectedPackage && destinationSelect.value && selectedPackage.destinationId !== destinationSelect.value) packageSelect.value = "";
  Array.from(packageSelect.options).forEach((option) => {
    if (!option.value) return;
    const travelPackage = getPackage(option.value);
    option.hidden = Boolean(destinationSelect.value && travelPackage && travelPackage.destinationId !== destinationSelect.value);
  });
}

function moveFromDetailsToBooking(destinationId, packageId = "") {
  const detailModal = document.getElementById("detailModal");
  if (detailModal.classList.contains("show")) {
    detailModal.addEventListener("hidden.bs.modal", () => openBooking(destinationId, packageId), { once: true });
    bootstrap.Modal.getOrCreateInstance(detailModal).hide();
    return;
  }
  openBooking(destinationId, packageId);
}

function setupBookingForm(form, modalContext = false) {
  if (!form) return;
  const destinationSelect = form.querySelector(".booking-destination");
  const packageSelect = form.querySelector(".booking-package");
  const dateInput = form.querySelector(".travel-date");
  const mobileInput = form.querySelector('input[name="mobile"]');
  if (dateInput) dateInput.min = new Date().toISOString().slice(0, 10);
  const validateMobile = () => {
    const digitCount = mobileInput.value.replace(/\D/g, "").length;
    const hasInvalidCharacters = /[^0-9+\s()-]/.test(mobileInput.value);
    mobileInput.setCustomValidity(!hasInvalidCharacters && digitCount >= 10 && digitCount <= 15 ? "" : "Enter a valid phone number with 10–15 digits and no letters.");
  };
  mobileInput.addEventListener("input", validateMobile);

  destinationSelect.addEventListener("change", () => filterPackagesForDestination(destinationSelect, packageSelect));
  filterPackagesForDestination(destinationSelect, packageSelect);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    event.stopPropagation();
    form.classList.add("was-validated");
    validateMobile();
    if (!form.checkValidity()) return;
    const successMessage = form.parentElement.querySelector(".booking-success");
    if (successMessage) {
      successMessage.classList.remove("d-none");
      successMessage.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
    form.reset();
    form.classList.remove("was-validated");
    Array.from(packageSelect.options).forEach((option) => { option.hidden = false; });
    if (modalContext) {
      setTimeout(() => {
        const modal = document.getElementById("bookingModal");
        if (modal && modal.classList.contains("show")) bootstrap.Modal.getOrCreateInstance(modal).hide();
      }, 2400);
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  addSharedModals();

  const homeDestinationTarget = document.getElementById("homeDestinations");
  if (homeDestinationTarget) homeDestinationTarget.innerHTML = destinations.slice(0, 6).map((destination) => destinationCard(destination, true)).join("");
  const homePackageTarget = document.getElementById("homePackages");
  if (homePackageTarget) homePackageTarget.innerHTML = packages.slice(0, 3).map((travelPackage) => packageCard(travelPackage, true)).join("");
  const bookingFormHost = document.getElementById("bookingFormHost");
  if (bookingFormHost) bookingFormHost.innerHTML = bookingFields("page-booking");

  renderListings();
  ["destinationSearch", "destinationCategory", "packageSearch", "priceFilter", "durationFilter", "packageSort"].forEach((id) => {
    const control = document.getElementById(id);
    if (control) control.addEventListener(control.tagName === "INPUT" ? "input" : "change", renderListings);
  });
  const clearDestinationFilters = document.getElementById("clearDestinationFilters");
  if (clearDestinationFilters) clearDestinationFilters.addEventListener("click", () => {
    document.getElementById("destinationSearch").value = "";
    document.getElementById("destinationCategory").value = "";
    renderListings();
  });
  const clearPackageFilters = document.getElementById("clearPackageFilters");
  if (clearPackageFilters) clearPackageFilters.addEventListener("click", () => {
    document.getElementById("packageSearch").value = "";
    document.getElementById("priceFilter").value = "";
    document.getElementById("durationFilter").value = "";
    document.getElementById("packageSort").value = "featured";
    renderListings();
  });

  const homeSearchForm = document.getElementById("homeSearchForm");
  if (homeSearchForm) homeSearchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const query = document.getElementById("homeDestinationSearch").value.trim();
    window.location.href = `./destinations.html${query ? `?search=${encodeURIComponent(query)}` : ""}`;
  });
  const searchParams = new URLSearchParams(window.location.search);
  const destinationSearch = document.getElementById("destinationSearch");
  if (destinationSearch && searchParams.has("search")) {
    destinationSearch.value = searchParams.get("search");
    renderListings();
  }

  const directBookingForm = document.querySelector("#bookingFormHost .booking-form");
  if (directBookingForm) setupBookingForm(directBookingForm);
  setupBookingForm(document.querySelector("#bookingModal .booking-form"), true);

  document.querySelectorAll(".auth-form").forEach((form) => {
    const passwordInput = form.querySelector('input[name="password"]');
    const confirmInput = form.querySelector('input[name="confirmPassword"]');
    const validateConfirmation = () => {
      if (confirmInput) confirmInput.setCustomValidity(confirmInput.value === passwordInput.value ? "" : "Passwords must match.");
    };
    passwordInput.addEventListener("input", validateConfirmation);
    if (confirmInput) confirmInput.addEventListener("input", validateConfirmation);
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      event.stopPropagation();
      validateConfirmation();
      form.classList.add("was-validated");
      if (!form.checkValidity()) return;
      window.location.href = form.id === "signupForm" ? "./SingnIn.html" : "./index.html";
    });
  });

  document.addEventListener("click", (event) => {
    const toggle = event.target.closest("[data-toggle-password]");
    if (!toggle) return;
    const input = document.getElementById(toggle.dataset.togglePassword);
    if (!input) return;
    const showPassword = input.type === "password";
    input.type = showPassword ? "text" : "password";
    toggle.setAttribute("aria-label", showPassword ? "Hide password" : "Show password");
    toggle.setAttribute("aria-pressed", String(showPassword));
    toggle.innerHTML = `<i class="bi ${showPassword ? "bi-eye-slash" : "bi-eye"}"></i>`;
  });

  document.addEventListener("click", (event) => {
    const actionButton = event.target.closest("[data-action]");
    if (!actionButton) return;
    const { action, id } = actionButton.dataset;
    if (action === "destination-details") {
      const destination = getDestination(id);
      if (destination) showDestination(destination);
    } else if (action === "package-details") {
      const travelPackage = getPackage(id);
      if (travelPackage) showPackage(travelPackage);
    } else if (action === "book-destination") {
      moveFromDetailsToBooking(id);
    } else if (action === "book-package") {
      const travelPackage = getPackage(id);
      if (travelPackage) moveFromDetailsToBooking(travelPackage.destinationId, id);
    }
  });
});
