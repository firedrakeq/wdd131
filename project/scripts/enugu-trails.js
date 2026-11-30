/* =========================================
   ENUGU TRAILS & HERITAGE GUIDE - SCRIPTS
   ========================================= */

const trailsData = [
  {
    name: "Awhum Waterfall & Cave",
    category: "waterfalls",
    location: "Amaugwe Village, Udi LGA",
    fee: "₦1,000 Entry",
    hours: "Mon–Sat: 8:00 AM – 5:00 PM",
    image: "images/awhum-waterfall.webp",
    description: "A 30-meter cascading waterfall beside a serene monastery cave, known for crystal-clear waters and quiet hiking trails."
  },
  {
    name: "Ngwo Pine Forest & Cave",
    category: "waterfalls",
    location: "Ngwo, Enugu North",
    fee: "₦500 Entry",
    hours: "Daily: 7:30 AM – 6:00 PM",
    image: "images/ngwo-pine-forest.webp",
    description: "Towering pine trees shading a limestone cave with a gentle waterfall and natural spring pool ideal for weekend picnics."
  },
  {
    name: "Nike Lake Resort & Waterfront",
    category: "lakes-hills",
    location: "Abakpa Nike, Enugu East",
    fee: "Free Lakeside Walk",
    hours: "Daily: 7:00 AM – 8:00 PM",
    image: "images/nike-lake.webp",
    description: "A tranquil freshwater lake surrounded by lush greenery, offering boat rides, birdwatching, and sunset views."
  },
  {
    name: "Ezeagu Tourist Complex",
    category: "waterfalls",
    location: "Obunofia Ndiuno, Ezeagu",
    fee: "₦1,000 Entry",
    hours: "Tue–Sun: 8:30 AM – 5:30 PM",
    image: "images/ezeagu-complex.webp",
    description: "A unique three-in-one natural wonder combining Ogbagada Waterfall, Ihudim Cave, and a warm natural spring lake."
  },
  {
    name: "Milliken Hill Viewpoint",
    category: "lakes-hills",
    location: "Ngwo / Iva Valley Ridge",
    fee: "Free Access",
    hours: "Daily: 6:30 AM – 6:00 PM",
    image: "images/milliken-hill.webp",
    description: "Historic winding hill road offering panoramic overlooks of Enugu city and the green valleys below."
  },
  {
    name: "Enugu Coal Mine Heritage Site",
    category: "heritage",
    location: "Iva Valley / Ogbete, Enugu",
    fee: "₦1,500 Guided Tour",
    hours: "Mon–Fri: 9:00 AM – 4:00 PM",
    image: "images/coal-mine.webp",
    description: "Explore the historic 1909 coal mining tunnels that earned Enugu its famous nickname as Nigeria's Coal City."
  }
];

const foodSpotsData = [
  {
    dish: "Okpa Nsukka (Bambara Nut Pudding)",
    spot: "9th Mile Corner & Holy Ghost Park Vendors",
    area: "Ngwo / Ogui Road",
    priceRange: "₦500 – ₦1,200",
    image: "images/okpa-dish.webp",
    description: "Steamed Bambara nut flour pudding wrapped in banana leaves, served hot with red palm oil and fresh pepper."
  },
  {
    dish: "Abacha & Ugba (African Salad)",
    spot: "New Haven & Independence Layout Bukas",
    area: "New Haven, Enugu",
    priceRange: "₦1,500 – ₦3,500",
    image: "images/abacha-dish.webp",
    description: "Shredded cassava tossed in palm oil dressing with ugba (oil bean), garden eggs, utazi leaves, and roasted mackerel."
  },
  {
    dish: "Nkwobi (Spiced Cow Foot)",
    spot: " Presidential Road & GRA Evening Lounges",
    area: "Independence Layout",
    priceRange: "₦3,000 – ₦5,500",
    image: "images/nkwobi-dish.webp",
    description: "Tender cow foot simmered in a rich, spicy palm-oil and potash sauce garnished with sliced onions and utazi."
  }
];

function initNavigation() {
  const menuBtn = document.getElementById("menu-toggle");
  const navMenu = document.getElementById("primary-nav");

  if (menuBtn && navMenu) {
    menuBtn.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", `${isOpen}`);
      menuBtn.textContent = isOpen ? "✕" : "☰";
    });
  }
}

function updateFooterDates() {
  const yearEl = document.getElementById("currentyear");
  const modifiedEl = document.getElementById("lastModified");

  if (yearEl) {
    yearEl.textContent = `${new Date().getFullYear()}`;
  }
  if (modifiedEl) {
    modifiedEl.textContent = `Last Modified: ${document.lastModified}`;
  }
}

function renderTrails(category = "all") {
  const container = document.getElementById("trails-container");
  if (!container) return;

  const filtered = category === "all"
    ? trailsData
    : trailsData.filter((trail) => trail.category === category);

  container.innerHTML = "";

  filtered.forEach((trail) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <img src="${trail.image}" alt="${trail.name} in Enugu" loading="lazy" width="600" height="400">
      <div class="card-body">
        <span class="badge">${trail.fee}</span>
        <h3>${trail.name}</h3>
        <p class="meta-text">${trail.location} • ${trail.hours}</p>
        <p>${trail.description}</p>
      </div>
    `;
    container.appendChild(card);
  });
}

function initTrailFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  if (buttons.length === 0) return;

  renderTrails("all");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const selectedCategory = btn.dataset.category;
      renderTrails(selectedCategory);
    });
  });
}

function renderFoods() {
  const foodContainer = document.getElementById("food-container");
  if (!foodContainer) return;

  foodContainer.innerHTML = "";

  foodSpotsData.forEach((item) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <img src="${item.image}" alt="${item.dish}" loading="lazy" width="600" height="400">
      <div class="card-body">
        <span class="badge">${item.priceRange}</span>
        <h3>${item.dish}</h3>
        <p class="meta-text">${item.spot} (${item.area})</p>
        <p>${item.description}</p>
      </div>
    `;
    foodContainer.appendChild(card);
  });
}

function initBudgetEstimator() {
  const budgetForm = document.getElementById("budget-form");
  const budgetOutput = document.getElementById("budget-output");
  if (!budgetForm || !budgetOutput) return;

  const savedEstimate = localStorage.getItem("enuguLastBudget");
  if (savedEstimate) {
    budgetOutput.classList.remove("hidden");
    budgetOutput.innerHTML = `<p><strong>Saved Estimate:</strong> ${savedEstimate}</p>`;
  }

  budgetForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const guests = Number(document.getElementById("guests").value);
    const tier = document.getElementById("tour-tier").value;
    const includeLunch = document.getElementById("include-lunch").checked;

    let perPersonCost = 3500;
    if (tier === "guided") {
      perPersonCost = 7500;
    } else if (tier === "full-day") {
      perPersonCost = 12000;
    }

    if (includeLunch) {
      perPersonCost += 2500;
    }

    let totalCost = guests * perPersonCost;
    let discountNote = "Standard group rate applied.";

    if (guests >= 5) {
      totalCost = Math.round(totalCost * 0.9);
      discountNote = "10% group discount applied (5+ visitors).";
    }

    const formattedTotal = `₦${totalCost.toLocaleString()}`;
    const summaryText = `${guests} visitor(s) on a ${tier} tour — Estimated Total: ${formattedTotal} (${discountNote})`;

    localStorage.setItem("enuguLastBudget", summaryText);

    budgetOutput.classList.remove("hidden");
    budgetOutput.innerHTML = `
      <h3>Estimated Trip Budget: ${formattedTotal}</h3>
      <p>${summaryText}</p>
    `;
  });
}

function initInquiryForm() {
  const inquiryForm = document.getElementById("inquiry-form");
  const inquiryOutput = document.getElementById("inquiry-output");
  if (!inquiryForm || !inquiryOutput) return;

  inquiryForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const visitorName = document.getElementById("visitor-name").value.trim();
    const visitDate = document.getElementById("visit-date").value;
    const trailChoice = document.getElementById("trail-select").value;

    inquiryOutput.classList.remove("hidden");
    inquiryOutput.innerHTML = `
      <h3>Request Received</h3>
      <p>Thank you, <strong>${visitorName}</strong>! Your itinerary note for <strong>${trailChoice}</strong> on <strong>${visitDate}</strong> has been recorded.</p>
    `;
    inquiryForm.reset();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  updateFooterDates();
  initTrailFilters();
  renderFoods();
  initBudgetEstimator();
  initInquiryForm();
});

