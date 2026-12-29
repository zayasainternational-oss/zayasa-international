/* ==========================================================================
   Zayasa International — Interactive Trade Experience
   ========================================================================== */

(() => {
  "use strict";

  const DESK_EMAIL = "zayasainternational@gmail.com";

  /* ------------------------------------------------------------------------
     Detailed Commodity Specification Data (for Spec Modal)
     ------------------------------------------------------------------------ */
  const COMMODITY_SPECS = {
    peanuts: {
      kicker: "Groundnuts · Oilseeds · HS 1202.42 / 1202.41",
      title: "Peanuts (Bold, Java & In-Shell)",
      image: "assets/peanuts.jpg",
      imageAlt: "Export-grade raw shelled and in-shell peanuts",
      rfqValue: "Peanuts (Bold & Java)",
      desc:
        "Sourced from prime Indian groundnut belts, mechanically cleaned, Sortex-sorted, and carefully dried to meet international confectionery, roasting, and crushing standards.",
      specs: [
        ["Varieties", "Bold (Runner), Java (Spanish), Red Skin, Blanched, In-Shell"],
        ["Counts / Ounce", "Bold: 38/42, 40/50, 50/60, 60/70 · Java: 50/60, 60/70, 70/80, 80/90"],
        ["Moisture", "Max 7.0% – 8.0%"],
        ["Admixture / Foreign Matter", "Max 1.0%"],
        ["Damaged / Broken", "Max 1.5% – 2.0%"],
        ["Oil Content", "46% – 50% (typical)"],
        ["Aflatoxin Control", "Lab-tested per destination limit (EU / GCC / Asia)"],
        ["Standard Packing", "25 kg / 50 kg New Jute, PP Bags, or Vacuum Cartons"],
        ["20' FCL Loadability", "18 – 20 MT (Shelled) · 10 – 12 MT (In-Shell)"],
        ["Dispatch", "India — Sea & Air Freight (FOB / CIF / CFR)"],
      ],
    },
    maize: {
      kicker: "Cereal Grains · HS 1005.90",
      title: "Maize (Yellow & White Corn)",
      image: "assets/maize.jpg",
      imageAlt: "Golden dried yellow maize kernels in ceramic bowl",
      rfqValue: "Maize (Yellow & White Corn)",
      desc:
        "Clean, sun-dried yellow and white maize suitable for poultry and livestock feed mills, starch extraction, ethanol plants, and human-consumption milling worldwide.",
      specs: [
        ["Types Available", "Yellow Maize (Feed & Food Grade) · White Maize"],
        ["Moisture", "Max 14.0% (13.5% for premium food grade)"],
        ["Foreign Matter / Admixture", "Max 1.0%"],
        ["Broken Kernels", "Max 2.0%"],
        ["Damaged / Discolored", "Max 2.0% – 3.0%"],
        ["Aflatoxin", "Max 20 PPB (stricter limits on request)"],
        ["Standard Packing", "25 kg / 50 kg PP Woven Bags or Container Bulk"],
        ["20' FCL Loadability", "24 – 25 MT"],
        ["Terms Offered", "FOB · CFR · CIF (L/C or T/T)"],
        ["Dispatch", "India — Sea & Air Freight (FOB / CIF / CFR)"],
      ],
    },
    chickpeas: {
      kicker: "Pulses & Legumes · HS 0713.20",
      title: "Chickpeas (Bengal Gram & Kabuli)",
      image: "assets/chickpeas.jpg",
      imageAlt: "Kabuli chickpeas, Desi Bengal gram, and split chana dal",
      rfqValue: "Chickpeas (Bengal Gram)",
      desc:
        "Double-cleaned and Sortex-graded Desi Bengal Gram, uniformly sized Kabuli Chickpeas, and bright split Chana Dal suited for wholesale distribution, flour milling (besan), and canning.",
      specs: [
        ["Varieties", "Desi Chickpeas (Bengal Gram), Kabuli Chana, Split Chana Dal"],
        ["Kabuli Sizes", "7mm, 8mm, 9mm, 10mm, 11mm, 12mm (40/42 to 75/80 count)"],
        ["Purity", "Min 99.0% Sortex Cleaned"],
        ["Moisture", "Max 12.0% – 13.0%"],
        ["Admixture", "Max 0.5% – 1.0%"],
        ["Broken / Damaged", "Max 1.0% – 2.0%"],
        ["Standard Packing", "25 kg / 50 kg PP Woven or Jute Bags (custom print)"],
        ["20' FCL Loadability", "23 – 24 MT"],
        ["Documentation", "Phytosanitary, Fumigation, Origin & Lab Report"],
        ["Dispatch", "India — Sea & Air Freight (FOB / CIF / CFR)"],
      ],
    },
    bajra: {
      kicker: "Millets · Cereal Grains · HS 1008.29",
      title: "Bajra (Pearl Millet)",
      image: "assets/bajra.jpg",
      imageAlt: "Export-grade Indian bajra pearl millet grains in stoneware bowl and jute sack",
      rfqValue: "Bajra (Pearl Millet)",
      desc:
        "Machine-cleaned and Sortex-graded Indian Bajra (Pearl Millet) valued for high nutrition, gluten-free milling, human consumption, and premium poultry and bird feed markets worldwide.",
      specs: [
        ["English / Trade Name", "Pearl Millet (Bajra / Pennisetum glaucum)"],
        ["Grades Available", "Human Food Grade · Bird & Animal Feed Grade"],
        ["Color", "Natural Greenish-Grey / Pale Golden"],
        ["Purity", "Min 99.0% Machine / Sortex Cleaned"],
        ["Moisture", "Max 12.0%"],
        ["Admixture / Foreign Matter", "Max 1.0%"],
        ["Damaged / Shrivelled", "Max 1.5% – 2.0%"],
        ["Standard Packing", "25 kg / 50 kg New PP Woven or Jute Bags"],
        ["20' FCL Loadability", "24 – 25 MT"],
        ["Dispatch", "India — Sea & Air Freight (FOB / CIF / CFR)"],
      ],
    },
    others: {
      kicker: "Allied Agro Portfolio · Multi-HS",
      title: "Rice, Spices, Oilseeds & Pulses",
      image: "assets/agro-others.jpg",
      imageAlt: "Assorted export rice, whole spices, and agricultural commodities",
      rfqValue: "Other Agro Commodities (Rice / Spices / Oilseeds)",
      desc:
        "Alongside peanuts, maize, chickpeas, and bajra (pearl millet), Zayasa International sources and consolidates a broad basket of Indian agricultural products tailored to regional importer demand.",
      specs: [
        ["Rice & Grains", "Basmati (1121 / Sella / Steam), Non-Basmati, Wheat, Sorghum (Jowar)"],
        ["Whole & Ground Spices", "Turmeric Fingers/Powder, Cumin, Coriander, Cardamom, Red Chili"],
        ["Oilseeds", "Natural & Hulled Sesame Seeds, Mustard Seeds, Soybean"],
        ["Additional Pulses", "Green Mung Beans, Red Lentils (Masoor), Toor Dal, Black Matpe"],
        ["Moisture", "10% – 13% depending on commodity"],
        ["Cleaning Standard", "Machine Cleaned / Sortex / Steam-Sterilized (on request)"],
        ["Standard Packing", "10 kg, 25 kg, 50 kg PP, Jute, or Kraft Paper Bags"],
        ["20' FCL Loadability", "16 – 25 MT (commodity dependent)"],
        ["Custom Consolidation", "Mixed-SKU containers arranged for qualified buyers"],
        ["Dispatch", "India — Sea & Air Freight (FOB / CIF / CFR)"],
      ],
    },
  };

  /* ------------------------------------------------------------------------
     Container Load Estimator Dataset (Indicative MT per container)
     ------------------------------------------------------------------------ */
  const LOAD_PROFILES = {
    "peanuts-shelled": {
      label: "Peanuts (Shelled Kernels)",
      mt20: 19.0,
      mt40: 27.0,
      tarePerBagKg: 0.14,
      note: "PP / Jute / Vacuum",
    },
    "peanuts-shell": {
      label: "Peanuts (In-Shell)",
      mt20: 11.0,
      mt40: 21.5,
      tarePerBagKg: 0.18,
      note: "Jute / PP Breathable",
    },
    maize: {
      label: "Maize (Yellow / White Corn)",
      mt20: 24.5,
      mt40: 27.5,
      tarePerBagKg: 0.12,
      note: "PP Woven / Bulk",
    },
    "chickpeas-desi": {
      label: "Chickpeas (Bengal Gram / Desi)",
      mt20: 24.0,
      mt40: 27.5,
      tarePerBagKg: 0.12,
      note: "PP / Jute Bags",
    },
    "chickpeas-kabuli": {
      label: "Chickpeas (Kabuli)",
      mt20: 24.0,
      mt40: 27.0,
      tarePerBagKg: 0.12,
      note: "PP Woven Bags",
    },
    bajra: {
      label: "Bajra (Pearl Millet)",
      mt20: 24.5,
      mt40: 27.5,
      tarePerBagKg: 0.12,
      note: "PP / Jute Bags",
    },
    rice: {
      label: "Other Agro Commodities (Rice / Spices / Oilseeds)",
      mt20: 24.0,
      mt40: 27.0,
      tarePerBagKg: 0.13,
      note: "PP / Jute / Non-Woven",
    },
  };

  /* ------------------------------------------------------------------------
     Header Scroll State & Current Year
     ------------------------------------------------------------------------ */
  const header = document.getElementById("site-header");
  const updateHeaderState = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 40);
  };
  updateHeaderState();
  window.addEventListener("scroll", updateHeaderState, { passive: true });

  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");

  const closeMobileNav = () => {
    if (!menuToggle || !mobileNav) return;
    menuToggle.setAttribute("aria-expanded", "false");
    mobileNav.hidden = true;
  };

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", () => {
      const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isExpanded));
      mobileNav.hidden = isExpanded;
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMobileNav);
    });
  }

  /* ------------------------------------------------------------------------
     Commodity Category Filters
     ------------------------------------------------------------------------ */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const commodityCards = document.querySelectorAll(".commodity-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter") || "all";

      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });

      commodityCards.forEach((card) => {
        const cat = card.getAttribute("data-category");
        const show = filter === "all" || cat === filter;
        card.hidden = !show;
        if (show) {
          card.classList.add("is-visible");
        }
      });
    });
  });

  /* ------------------------------------------------------------------------
     Helper: Jump to RFQ and Pre-fill Fields
     ------------------------------------------------------------------------ */
  const rfqCommodity = document.getElementById("rfq-commodity");
  const rfqQuantity = document.getElementById("rfq-quantity");
  const rfqPacking = document.getElementById("rfq-packing");
  const rfqMessage = document.getElementById("rfq-message");
  const rfqForm = document.getElementById("rfq-form");
  const rfqSuccess = document.getElementById("rfq-success");
  const contactSection = document.getElementById("contact");

  const jumpToRfq = ({ commodity, quantity, packing, note } = {}) => {
    if (rfqForm && rfqSuccess) {
      rfqForm.hidden = false;
      rfqSuccess.hidden = true;
    }
    if (commodity && rfqCommodity) {
      const match = Array.from(rfqCommodity.options).find(
        (opt) => opt.value === commodity
      );
      if (match) rfqCommodity.value = commodity;
    }
    if (quantity && rfqQuantity) rfqQuantity.value = quantity;
    if (packing && rfqPacking) rfqPacking.value = packing;
    if (note && rfqMessage) rfqMessage.value = note;

    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth", block: "start" });
      setTimeout(() => {
        document.getElementById("rfq-name")?.focus({ preventScroll: true });
      }, 550);
    }
  };

  document.querySelectorAll("[data-inquire]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const commodity = btn.getAttribute("data-inquire");
      jumpToRfq({ commodity });
    });
  });

  /* ------------------------------------------------------------------------
     Export Specification Modal
     ------------------------------------------------------------------------ */
  const modal = document.getElementById("spec-modal");
  const modalClose = document.getElementById("modal-close");
  const modalCloseSec = document.getElementById("modal-close-secondary");
  const modalImg = document.getElementById("modal-img");
  const modalKicker = document.getElementById("modal-kicker");
  const modalTitle = document.getElementById("modal-title");
  const modalDesc = document.getElementById("modal-desc");
  const modalSpecs = document.getElementById("modal-specs");
  const modalInquireBtn = document.getElementById("modal-inquire-btn");

  let activeModalRfqValue = "";
  let lastFocusedEl = null;

  const closeModal = () => {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    lastFocusedEl?.focus?.();
  };

  const openModal = (specId, triggerEl) => {
    const data = COMMODITY_SPECS[specId];
    if (!modal || !data) return;

    lastFocusedEl = triggerEl || document.activeElement;
    activeModalRfqValue = data.rfqValue;

    modalImg.src = data.image;
    modalImg.alt = data.imageAlt;
    modalKicker.textContent = data.kicker;
    modalTitle.textContent = data.title;
    modalDesc.textContent = data.desc;

    modalSpecs.innerHTML = "";
    data.specs.forEach(([label, value]) => {
      const row = document.createElement("div");
      const dt = document.createElement("dt");
      dt.textContent = label;
      const dd = document.createElement("dd");
      dd.textContent = value;
      row.append(dt, dd);
      modalSpecs.appendChild(row);
    });

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modalClose?.focus();
  };

  document.querySelectorAll("[data-spec-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openModal(btn.getAttribute("data-spec-id"), btn);
    });
  });

  modalClose?.addEventListener("click", closeModal);
  modalCloseSec?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && !modal.hidden) {
      closeModal();
    }
  });

  modalInquireBtn?.addEventListener("click", () => {
    closeModal();
    jumpToRfq({ commodity: activeModalRfqValue });
  });

  /* ------------------------------------------------------------------------
     Interactive Container Load & Packing Estimator
     ------------------------------------------------------------------------ */
  const calcCommodity = document.getElementById("calc-commodity");
  const calcBag = document.getElementById("calc-bag");
  const calcContainer = document.getElementById("calc-container");
  const calcCount = document.getElementById("calc-containers-count");
  const calcCountLabel = document.getElementById("calc-count-label");
  const resMt = document.getElementById("res-mt");
  const resBags = document.getElementById("res-bags");
  const resGross = document.getElementById("res-gross");
  const resNote = document.getElementById("res-note");
  const btnAttachEstimate = document.getElementById("btn-attach-estimate");

  const computeEstimate = () => {
    const key = calcCommodity?.value || "peanuts-shelled";
    const profile = LOAD_PROFILES[key] || LOAD_PROFILES["peanuts-shelled"];
    const bagKg = Number(calcBag?.value || 50);
    const containerFt = calcContainer?.value === "40" ? "40" : "20";
    const qtyContainers = Math.max(1, Number(calcCount?.value || 1));

    const perContainerMt = containerFt === "40" ? profile.mt40 : profile.mt20;
    const totalNetMt = perContainerMt * qtyContainers;
    const bagsCount = Math.floor((totalNetMt * 1000) / bagKg);
    const adjustedNetMt = (bagsCount * bagKg) / 1000;
    const tareMt = (bagsCount * profile.tarePerBagKg) / 1000;
    const grossMt = adjustedNetMt + tareMt;

    if (calcCountLabel) calcCountLabel.textContent = String(qtyContainers);
    if (resMt) resMt.textContent = `${adjustedNetMt.toFixed(1)} MT`;
    if (resBags) resBags.textContent = bagsCount.toLocaleString("en-IN");
    if (resGross) resGross.textContent = `${grossMt.toFixed(2)} MT`;
    if (resNote) resNote.textContent = profile.note;

    return {
      profile,
      bagKg,
      containerFt,
      qtyContainers,
      adjustedNetMt,
      bagsCount,
    };
  };

  [calcCommodity, calcBag, calcContainer, calcCount].forEach((el) => {
    el?.addEventListener("input", computeEstimate);
    el?.addEventListener("change", computeEstimate);
  });
  computeEstimate();

  btnAttachEstimate?.addEventListener("click", () => {
    const est = computeEstimate();
    const labelMap = {
      "Peanuts (Shelled Kernels)": "Peanuts (Bold & Java)",
      "Chickpeas (Bengal Gram / Desi)": "Chickpeas (Bengal Gram)",
    };
    const mappedCommodity = labelMap[est.profile.label] || est.profile.label;

    jumpToRfq({
      commodity: mappedCommodity,
      quantity: `${est.qtyContainers} × ${est.containerFt}' FCL (approx. ${est.adjustedNetMt.toFixed(1)} MT)`,
      packing: `${est.bagKg} kg bags (${est.bagsCount.toLocaleString("en-IN")} approx. bags)`,
      note: `Estimated via load calculator: ${est.qtyContainers} × ${est.containerFt}' FCL of ${est.profile.label}, approx. ${est.adjustedNetMt.toFixed(1)} MT net weight packed in ${est.bagKg} kg bags (${est.profile.note}). Please quote best current pricing and shipment schedule.`,
    });
  });

  /* ------------------------------------------------------------------------
     RFQ Form Validation, Reference Generation, Copy & Mailto
     ------------------------------------------------------------------------ */
  const rfqError = document.getElementById("rfq-error");
  const rfqRef = document.getElementById("rfq-ref");
  const rfqSummary = document.getElementById("rfq-summary");
  const rfqMailto = document.getElementById("rfq-mailto");
  const rfqWhatsapp = document.getElementById("rfq-whatsapp");
  const rfqCopy = document.getElementById("rfq-copy");
  const rfqReset = document.getElementById("rfq-reset");

  const DESK_WHATSAPP = "919945495525";

  const showError = (msg) => {
    if (!rfqError) return;
    rfqError.textContent = msg;
    rfqError.hidden = false;
  };

  const clearError = () => {
    if (!rfqError) return;
    rfqError.textContent = "";
    rfqError.hidden = true;
  };

  rfqForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    clearError();

    const name = document.getElementById("rfq-name")?.value.trim() || "";
    const company = document.getElementById("rfq-company")?.value.trim() || "";
    const email = document.getElementById("rfq-email")?.value.trim() || "";
    const destination = document.getElementById("rfq-destination")?.value.trim() || "";
    const commodity = rfqCommodity?.value.trim() || "";
    const incoterm = document.getElementById("rfq-incoterm")?.value || "CIF";
    const quantity = rfqQuantity?.value.trim() || "To be confirmed";
    const packing = rfqPacking?.value.trim() || "Standard export packing";
    const message = rfqMessage?.value.trim() || "None specified";

    if (!name || !email || !destination || !commodity) {
      showError("Please complete your name, business email, destination port, and commodity.");
      return;
    }

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailOk) {
      showError("Please enter a valid business email address.");
      return;
    }

    const refCode = `ZY-${String(Math.floor(1000 + Math.random() * 9000))}`;
    const summaryText = [
      `RFQ Reference: ${refCode}`,
      `Buyer Name: ${name}`,
      company ? `Company: ${company}` : null,
      `Email: ${email}`,
      `Destination: ${destination}`,
      `Commodity: ${commodity}`,
      `Incoterm: ${incoterm}`,
      `Quantity: ${quantity}`,
      `Packing: ${packing}`,
      `Notes: ${message}`,
    ]
      .filter(Boolean)
      .join("\n");

    if (rfqRef) rfqRef.textContent = refCode;
    if (rfqSummary) rfqSummary.textContent = summaryText;

    const subject = encodeURIComponent(`[${refCode}] Trade Inquiry — ${commodity} (${destination})`);
    const bodyText = `Hello Zayasa International Export Desk,\n\n${summaryText}\n\nBest regards,\n${name}`;
    const body = encodeURIComponent(bodyText);
    if (rfqMailto) {
      rfqMailto.href = `mailto:${DESK_EMAIL}?subject=${subject}&body=${body}`;
    }
    const waUrl = `https://wa.me/${DESK_WHATSAPP}?text=${body}`;
    if (rfqWhatsapp) {
      rfqWhatsapp.href = waUrl;
    }

    rfqForm.hidden = true;
    if (rfqSuccess) rfqSuccess.hidden = false;

    const mode = e.submitter?.getAttribute("data-mode") || "whatsapp";
    if (mode === "whatsapp") {
      window.open(waUrl, "_blank", "noopener,noreferrer");
    }
  });

  rfqCopy?.addEventListener("click", async () => {
    const text = rfqSummary?.textContent || "";
    if (!text) return;
    const orig = rfqCopy.textContent;
    try {
      await navigator.clipboard.writeText(text);
      rfqCopy.textContent = "Copied";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(rfqSummary);
      const sel = window.getSelection();
      sel?.removeAllRanges();
      sel?.addRange(range);
      rfqCopy.textContent = "Selected";
    }
    setTimeout(() => {
      rfqCopy.textContent = orig;
    }, 1800);
  });

  rfqReset?.addEventListener("click", () => {
    rfqForm?.reset();
    clearError();
    if (rfqForm) rfqForm.hidden = false;
    if (rfqSuccess) rfqSuccess.hidden = true;
  });

  /* ------------------------------------------------------------------------
     Scroll Reveal Choreography
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length > 0) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }
})();
