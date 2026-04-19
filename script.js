const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const numberFormat = new Intl.NumberFormat("en-IN", {
  maximumFractionDigits: 0,
});

const nav = document.querySelector("#site-nav");
const navToggle = document.querySelector(".nav-toggle");

if (nav && navToggle) {
  navToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

document.querySelectorAll("[data-tabs]").forEach((tabGroup) => {
  const buttons = tabGroup.querySelectorAll(".tab-button");
  const panels = tabGroup.querySelectorAll(".tab-panel");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const targetId = button.dataset.tabTarget;

      buttons.forEach((item) => {
        item.classList.remove("is-active");
        item.setAttribute("aria-selected", "false");
      });

      panels.forEach((panel) => {
        const isTarget = panel.id === targetId;
        panel.classList.toggle("is-active", isTarget);
        panel.hidden = !isTarget;
      });

      button.classList.add("is-active");
      button.setAttribute("aria-selected", "true");
    });
  });
});

const calculatorForm = document.querySelector("#solar-calculator");
if (calculatorForm) {
  const monthlyBillInput = document.querySelector("#monthlyBill");
  const sunlightHoursInput = document.querySelector("#sunlightHours");
  const roofAreaInput = document.querySelector("#roofArea");
  const propertyTypeInput = document.querySelector("#propertyType");

  const systemSizeOutput = document.querySelector("#systemSize");
  const monthlySavingsOutput = document.querySelector("#monthlySavings");
  const annualGenerationOutput = document.querySelector("#annualGeneration");
  const paybackPeriodOutput = document.querySelector("#paybackPeriod");
  const carbonOffsetOutput = document.querySelector("#carbonOffset");
  const treeEquivalentOutput = document.querySelector("#treeEquivalent");
  const estimatorNoteOutput = document.querySelector("#estimatorNote");
  const downloadEstimateButton = document.querySelector("#downloadEstimate");

  function getEstimate() {
  const monthlyBill = Math.max(Number(monthlyBillInput.value) || 0, 0);
  const sunlightHours = Math.min(Math.max(Number(sunlightHoursInput.value) || 0, 1), 12);
  const roofArea = Math.max(Number(roofAreaInput.value) || 0, 100);
  const propertyType = propertyTypeInput.value;

  const typeFactor = {
      home: 1,
      business: 1.2,
      institution: 1.1,
  }[propertyType] || 1;

  const roofLimitedKw = roofArea / 100;
  const billBasedKw = (monthlyBill / 1000) * typeFactor;
  const recommendedKw = Math.max(1.5, Math.min(roofLimitedKw, billBasedKw));
  const monthlySavings = monthlyBill * Math.min(0.72, 0.47 + sunlightHours / 20);
  const annualGeneration = recommendedKw * sunlightHours * 365 * 0.84;
  const estimatedSystemCost = recommendedKw * 65000;
  const annualSavings = monthlySavings * 12;
  const paybackYears = annualSavings > 0 ? estimatedSystemCost / annualSavings : 0;

  // Earth Day specific calculations
  const kgCo2PerKwh = 0.8; // Average kg of CO2 per kWh in India (can be localized)
  const annualCo2OffsetKg = annualGeneration * kgCo2PerKwh;
  const annualCo2OffsetTons = annualCo2OffsetKg / 1000;
  const treesPerTonCo2 = 45; // Approx. trees needed to offset 1 ton of CO2 annually
  const equivalentTrees = annualCo2OffsetTons * treesPerTonCo2;

  return {
      monthlyBill,
      sunlightHours,
      roofArea,
      propertyType,
      recommendedKw,
      monthlySavings,
      annualGeneration,
      paybackYears,
      estimatedSystemCost,
      annualCo2OffsetTons,
      equivalentTrees,
  };
  }

  function renderEstimate(event) {
  if (event) {
      event.preventDefault();
  }

  const estimate = getEstimate();
  const propertyLabel =
      propertyTypeInput.options[propertyTypeInput.selectedIndex]?.text || "Property";

  systemSizeOutput.textContent = `${estimate.recommendedKw.toFixed(1)} kW`;
  monthlySavingsOutput.textContent = currency.format(estimate.monthlySavings);
  annualGenerationOutput.textContent = `${numberFormat.format(estimate.annualGeneration)} kWh`;
  paybackPeriodOutput.textContent = `${estimate.paybackYears.toFixed(1)} years`;
  carbonOffsetOutput.textContent = `${estimate.annualCo2OffsetTons.toFixed(1)} Tons`;
  treeEquivalentOutput.textContent = `${numberFormat.format(estimate.equivalentTrees)}`;
  estimatorNoteOutput.textContent =
      `${propertyLabel} estimate based on ${estimate.sunlightHours.toFixed(1)} sunlight hours/day, ` +
      `${numberFormat.format(estimate.roofArea)} sq ft roof area, and a monthly bill of ${currency.format(estimate.monthlyBill)}.`;

  const financeSystemSizeInput = document.querySelector("#financeSystemSize");
  if (financeSystemSizeInput && !financeSystemSizeInput.dataset.userEdited) {
      financeSystemSizeInput.value = estimate.recommendedKw.toFixed(1);
      financeSystemSizeInput.dispatchEvent(new Event("input", { bubbles: true }));
  }
  }

  calculatorForm.addEventListener("submit", renderEstimate);
  renderEstimate();

  if (downloadEstimateButton) {
  downloadEstimateButton.addEventListener("click", () => {
      const estimate = getEstimate();
      const text = [
      "HelioGrid Solar Estimate Brief",
      `Property type: ${estimate.propertyType}`,
      `Monthly bill: ${currency.format(estimate.monthlyBill)}`,
      `Sunlight hours: ${estimate.sunlightHours.toFixed(1)} per day`,
      `Roof area: ${numberFormat.format(estimate.roofArea)} sq ft`,
      `Recommended system size: ${estimate.recommendedKw.toFixed(1)} kW`,
      `Estimated monthly savings: ${currency.format(estimate.monthlySavings)}`,
      `Estimated annual generation: ${numberFormat.format(estimate.annualGeneration)} kWh`,
      `Annual Carbon Offset: ${estimate.annualCo2OffsetTons.toFixed(1)} Tons`,
      `Equivalent Trees: ${numberFormat.format(estimate.equivalentTrees)}`,
      `Estimated payback period: ${estimate.paybackYears.toFixed(1)} years`,
      ].join("\n");

      const blob = new Blob([text], { type: "text/plain" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "heliogrid-estimate.txt";
      link.click();
      URL.revokeObjectURL(url);
  });
  }
  }

  // Community Pledge Tracker
  const pledgeButton = document.querySelector("#pledgeBtn");
  const pledgeCounter = document.querySelector("#pledgeCounter");

  if (pledgeButton && pledgeCounter) {
  let currentPledges = Number(localStorage.getItem("heliogrid-pledges")) || 1428; // Starting from the initial value in HTML
  pledgeCounter.textContent = numberFormat.format(currentPledges);

  pledgeButton.addEventListener("click", () => {
  currentPledges++;
  localStorage.setItem("heliogrid-pledges", String(currentPledges));
  pledgeCounter.textContent = numberFormat.format(currentPledges);
  });
  }

  const financePlanner = document.querySelector("#financePlanner");if (financePlanner) {
  const financeSystemSizeInput = document.querySelector("#financeSystemSize");
  const subsidyInput = document.querySelector("#subsidy");
  const downPaymentInput = document.querySelector("#downPayment");
  const tenureInput = document.querySelector("#tenure");

  const estimatedProjectCostOutput = document.querySelector("#estimatedProjectCost");
  const netProjectCostOutput = document.querySelector("#netProjectCost");
  const monthlyEmiOutput = document.querySelector("#monthlyEmi");
  const financeBreakEvenOutput = document.querySelector("#financeBreakEven");
  const financeNoteOutput = document.querySelector("#financeNote");

  financeSystemSizeInput.addEventListener("input", () => {
    financeSystemSizeInput.dataset.userEdited = "true";
  });

  function renderFinance(event) {
    if (event) {
      event.preventDefault();
    }

    const systemSize = Math.max(Number(financeSystemSizeInput.value) || 0, 1);
    const subsidy = Math.max(Number(subsidyInput.value) || 0, 0);
    const downPayment = Math.max(Number(downPaymentInput.value) || 0, 0);
    const tenureYears = Math.max(Number(tenureInput.value) || 1, 1);
    const annualInterestRate = 0.1;

    const projectCost = systemSize * 65000;
    const financedAmount = Math.max(projectCost - subsidy - downPayment, 0);
    const monthlyRate = annualInterestRate / 12;
    const totalMonths = tenureYears * 12;
    const emi =
      financedAmount === 0
        ? 0
        : (financedAmount * monthlyRate * (1 + monthlyRate) ** totalMonths) /
          ((1 + monthlyRate) ** totalMonths - 1);
    const indicativeMonthlySavings = systemSize * 650;
    const breakEvenYears =
      indicativeMonthlySavings > 0
        ? (projectCost - subsidy) / (indicativeMonthlySavings * 12)
        : 0;

    estimatedProjectCostOutput.textContent = currency.format(projectCost);
    netProjectCostOutput.textContent = currency.format(Math.max(projectCost - subsidy - downPayment, 0));
    monthlyEmiOutput.textContent = currency.format(emi);
    financeBreakEvenOutput.textContent = `${breakEvenYears.toFixed(1)} years`;
    financeNoteOutput.textContent =
      `Based on ${systemSize.toFixed(1)} kW, ${tenureYears}-year tenure, and a planning interest rate of 10% per year.`;
  }

  financePlanner.addEventListener("submit", renderFinance);
  renderFinance();
}

const testimonials = [
  {
    quote:
      "The proposal felt like it came from a serious infrastructure team, not just a reseller.",
    meta: "Operations head, commercial client",
  },
  {
    quote:
      "We liked that the savings estimate, roof layout, and maintenance view were all easy to understand.",
    meta: "Homeowner, residential client",
  },
  {
    quote:
      "The delivery plan was structured enough for internal approvals and finance review.",
    meta: "Admin team, institutional client",
  },
];

const testimonialQuote = document.querySelector("#testimonialQuote");
const testimonialMeta = document.querySelector("#testimonialMeta");
const prevTestimonialButton = document.querySelector("#prevTestimonial");
const nextTestimonialButton = document.querySelector("#nextTestimonial");

if (testimonialQuote && testimonialMeta && prevTestimonialButton && nextTestimonialButton) {
  let testimonialIndex = 0;

  function renderTestimonial(index) {
    testimonialQuote.textContent = `“${testimonials[index].quote}”`;
    testimonialMeta.textContent = testimonials[index].meta;
  }

  prevTestimonialButton.addEventListener("click", () => {
    testimonialIndex = (testimonialIndex - 1 + testimonials.length) % testimonials.length;
    renderTestimonial(testimonialIndex);
  });

  nextTestimonialButton.addEventListener("click", () => {
    testimonialIndex = (testimonialIndex + 1) % testimonials.length;
    renderTestimonial(testimonialIndex);
  });

  renderTestimonial(testimonialIndex);
}

const filterButtons = document.querySelectorAll("[data-filter]");
const projectCards = document.querySelectorAll("[data-project-category]");
if (filterButtons.length && projectCards.length) {
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;

      filterButtons.forEach((item) => item.classList.remove("is-active"));
      button.classList.add("is-active");

      projectCards.forEach((card) => {
        const category = card.dataset.projectCategory;
        card.hidden = !(filter === "all" || filter === category);
      });
    });
  });
}

const faqSearchInput = document.querySelector("#faqSearch");
const faqItems = document.querySelectorAll(".faq-item");
if (faqSearchInput && faqItems.length) {
  faqSearchInput.addEventListener("input", () => {
    const query = faqSearchInput.value.trim().toLowerCase();

    faqItems.forEach((item) => {
      const text = item.textContent.toLowerCase();
      item.hidden = !text.includes(query);
    });
  });
}

const contactForm = document.querySelector("#contactForm");
const formFeedback = document.querySelector("#formFeedback");
const submissionsContainer = document.querySelector("#savedSubmissions");

function readStoredSubmissions() {
  try {
    return JSON.parse(localStorage.getItem("heliogrid-submissions") || "[]");
  } catch {
    return [];
  }
}

function writeStoredSubmissions(items) {
  localStorage.setItem("heliogrid-submissions", JSON.stringify(items.slice(0, 5)));
}

function renderStoredSubmissions() {
  if (!submissionsContainer) {
    return;
  }

  const submissions = readStoredSubmissions();
  submissionsContainer.innerHTML = "";

  if (!submissions.length) {
    submissionsContainer.innerHTML =
      '<p class="status-text">Recent enquiries from this browser will appear here.</p>';
    return;
  }

  submissions.forEach((submission) => {
    const item = document.createElement("article");
    item.className = "submission-item";
    item.innerHTML = `
      <strong>${submission.name}</strong>
      <p class="status-text">${submission.interest} | ${submission.callback}</p>
      <p>${submission.message}</p>
    `;
    submissionsContainer.appendChild(item);
  });
}

if (contactForm && formFeedback) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formFeedback.className = "status-text";

    const formData = new FormData(contactForm);
    const values = Object.fromEntries(formData.entries());

    if (Object.values(values).some((value) => !String(value).trim())) {
      formFeedback.textContent = "Please complete every field before sending your enquiry.";
      return;
    }

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email);
    if (!emailOk) {
      formFeedback.textContent = "Please enter a valid email address.";
      return;
    }

    const phoneDigits = values.phone.replace(/\D/g, "");
    if (phoneDigits.length < 10) {
      formFeedback.textContent = "Please enter a valid phone number with at least 10 digits.";
      return;
    }

    const stored = readStoredSubmissions();
    stored.unshift(values);
    writeStoredSubmissions(stored);
    renderStoredSubmissions();

    formFeedback.textContent =
      `Thanks, ${values.name}. Your enquiry has been prepared and saved in this browser for demo purposes.`;
    contactForm.reset();
  });

  renderStoredSubmissions();
}
