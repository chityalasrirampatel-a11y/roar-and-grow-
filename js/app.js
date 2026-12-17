/**
 * Rorang Grow — Prototype Website Interactivity & Data Hydration
 * ---------------------------------------------------------------------------
 * Reads editable content from `window.RORANG_GROW_DATA` (js/site-data.js),
 * renders dynamic sections, manages gallery filtering & lightbox previews,
 * mobile navigation, and enquiry form validation + demo confirmation.
 */

(function () {
  "use strict";

  const data = window.RORANG_GROW_DATA;
  if (!data) {
    console.error("RORANG_GROW_DATA is missing. Ensure js/site-data.js is loaded before js/app.js.");
    return;
  }

  /* -------------------------------------------------------------------------
     Utilities
     ------------------------------------------------------------------------- */
  function getByPath(obj, path) {
    return path.split(".").reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
  }

  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  }

  function createSvgIcon(pathD, width, height) {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("width", String(width || 18));
    svg.setAttribute("height", String(height || 18));
    svg.setAttribute("fill", "none");
    svg.setAttribute("aria-hidden", "true");

    pathD.forEach((d) => {
      const path = document.createElementNS(ns, "path");
      path.setAttribute("d", d);
      path.setAttribute("stroke", "currentColor");
      path.setAttribute("stroke-width", "2");
      path.setAttribute("stroke-linecap", "round");
      path.setAttribute("stroke-linejoin", "round");
      svg.appendChild(path);
    });
    return svg;
  }

  /* -------------------------------------------------------------------------
     1. Bind Simple Text Nodes & Hero Visuals
     ------------------------------------------------------------------------- */
  function hydrateBoundText() {
    document.querySelectorAll("[data-bind]").forEach((el) => {
      const val = getByPath(data, el.getAttribute("data-bind"));
      if (typeof val === "string") {
        el.textContent = val;
      }
    });

    const heroImg = document.getElementById("hero-image");
    const heroPlaceholderBadge = document.getElementById("hero-placeholder-badge");
    if (heroImg && data.hero) {
      heroImg.src = data.hero.imageSrc;
      heroImg.alt = data.hero.imageAlt || "Rorang Grow residential home";
    }
    if (heroPlaceholderBadge && data.hero) {
      heroPlaceholderBadge.hidden = !data.hero.isPlaceholderImage;
      if (data.hero.placeholderCaption) {
        heroPlaceholderBadge.textContent = data.hero.placeholderCaption;
      }
    }

    const materialsList = document.getElementById("hero-materials-list");
    if (materialsList && Array.isArray(data.hero?.materialNotes)) {
      materialsList.replaceChildren();
      data.hero.materialNotes.forEach((label) => {
        materialsList.appendChild(createEl("li", "material-chip", label));
      });
    }
  }

  /* -------------------------------------------------------------------------
     2. Call Us Links & Placeholder Notice Toast
     ------------------------------------------------------------------------- */
  const callToast = document.getElementById("call-toast");
  const callToastNumber = document.getElementById("call-toast-number");
  const callToastMessage = document.getElementById("call-toast-message");
  const callToastClose = document.getElementById("call-toast-close");
  let callToastTimer = null;

  function showCallNotice() {
    if (!callToast) return;
    callToastNumber.textContent = data.contact.phoneDisplay;
    callToastMessage.textContent = data.contact.demoNotice;
    callToast.hidden = false;

    if (callToastTimer) window.clearTimeout(callToastTimer);
    callToastTimer = window.setTimeout(() => {
      callToast.hidden = true;
    }, 6500);
  }

  if (callToastClose) {
    callToastClose.addEventListener("click", () => {
      callToast.hidden = true;
    });
  }

  function setupCallButtons() {
    const cleanHref = (data.contact?.phoneHref || "").trim();
    const hasRealNumber = cleanHref.length > 0;

    document.querySelectorAll("[data-call-button]").forEach((btn) => {
      if (hasRealNumber) {
        btn.setAttribute("href", `tel:${cleanHref}`);
        btn.setAttribute("aria-label", `Call Rorang Grow at ${data.contact.phoneDisplay}`);
      } else {
        btn.setAttribute("href", "#contact");
        btn.addEventListener("click", () => {
          showCallNotice();
        });
      }
    });
  }

  /* -------------------------------------------------------------------------
     3. Homes Gallery & Direct Enquiry Selection
     ------------------------------------------------------------------------- */
  let activeHomeContext = null;
  let lastAutoMessage = "";

  const selectedHomeBanner = document.getElementById("selected-home-banner");
  const selectedHomeNameEl = document.getElementById("selected-home-name");
  const clearSelectedHomeBtn = document.getElementById("clear-selected-home");
  const enquiryForm = document.getElementById("enquiry-form");
  const enquiryConfirmation = document.getElementById("enquiry-confirmation");
  const enquiryCard = document.getElementById("enquiry-form-card");
  const enquiryNameInput = document.getElementById("enquiry-name");
  const enquiryMessageInput = document.getElementById("enquiry-message");

  function selectHomeForEnquiry(home) {
    activeHomeContext = home;
    if (selectedHomeBanner && selectedHomeNameEl) {
      selectedHomeNameEl.textContent = `${home.name} — ${home.location}`;
      selectedHomeBanner.hidden = false;
    }

    // Return from confirmation screen if the user already submitted once
    if (enquiryForm && enquiryConfirmation && !enquiryConfirmation.hidden) {
      enquiryConfirmation.hidden = true;
      enquiryForm.hidden = false;
    }

    if (enquiryMessageInput) {
      const currentVal = enquiryMessageInput.value.trim();
      const suggested = `Hello Rorang Grow, I would like to enquire about ${home.name} (${home.location}). Please get in touch with details.`;
      if (!currentVal || currentVal === lastAutoMessage) {
        enquiryMessageInput.value = suggested;
        lastAutoMessage = suggested;
      }
    }

    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    if (enquiryCard) {
      enquiryCard.classList.add("is-highlighted");
      window.setTimeout(() => enquiryCard.classList.remove("is-highlighted"), 1600);
    }

    window.setTimeout(() => {
      if (enquiryNameInput) enquiryNameInput.focus({ preventScroll: true });
    }, 450);
  }

  if (clearSelectedHomeBtn) {
    clearSelectedHomeBtn.addEventListener("click", () => {
      activeHomeContext = null;
      selectedHomeBanner.hidden = true;
      if (enquiryMessageInput && enquiryMessageInput.value.trim() === lastAutoMessage) {
        enquiryMessageInput.value = "";
        lastAutoMessage = "";
      }
    });
  }

  function renderHomes() {
    const grid = document.getElementById("homes-grid");
    if (!grid || !Array.isArray(data.homes?.items)) return;
    grid.replaceChildren();

    data.homes.items.forEach((home) => {
      const card = createEl("article", "home-card");

      // Media wrapper
      const media = createEl("div", "home-media");
      const img = document.createElement("img");
      img.src = home.imageSrc;
      img.alt = home.imageAlt || `${home.name} photo`;
      img.loading = "lazy";
      img.width = 800;
      img.height = 600;
      media.appendChild(img);

      const mediaTop = createEl("div", "home-media-top");
      if (home.status) {
        mediaTop.appendChild(createEl("span", "home-status-pill", home.status));
      }
      if (home.isPlaceholderImage) {
        mediaTop.appendChild(createEl("span", "placeholder-pill", "Sample Photo"));
      }
      media.appendChild(mediaTop);

      const zoomBtn = createEl("button", "zoom-photo-btn");
      zoomBtn.type = "button";
      zoomBtn.setAttribute("aria-label", `View larger photo of ${home.name}`);
      zoomBtn.appendChild(
        createSvgIcon(["M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"], 16, 16)
      );
      zoomBtn.addEventListener("click", () => {
        openLightbox(
          [
            {
              type: "photo",
              categoryLabel: home.series || "Home Listing",
              title: home.name,
              caption: `${home.location} · ${home.price}`,
              mediaSrc: home.imageSrc,
              isPlaceholder: home.isPlaceholderImage
            }
          ],
          0,
          zoomBtn
        );
      });
      media.appendChild(zoomBtn);
      card.appendChild(media);

      // Card body
      const body = createEl("div", "home-body");
      if (home.series) {
        body.appendChild(createEl("p", "home-series", home.series));
      }
      body.appendChild(createEl("h3", "home-name", home.name));

      const loc = createEl("p", "home-location");
      loc.appendChild(
        createSvgIcon(
          [
            "M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0Z",
            "M12 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"
          ],
          16,
          16
        )
      );
      loc.appendChild(document.createTextNode(home.location));
      body.appendChild(loc);

      // Editable Price strip
      const priceBox = createEl("div", "home-price-box");
      priceBox.appendChild(createEl("span", "home-price-label", "Price"));
      priceBox.appendChild(createEl("span", "home-price-value", home.price || "[Price Placeholder]"));
      body.appendChild(priceBox);

      if (home.summary) {
        body.appendChild(createEl("p", "home-summary", home.summary));
      }

      if (Array.isArray(home.features) && home.features.length > 0) {
        const featList = createEl("ul", "home-features");
        home.features.forEach((feat) => {
          featList.appendChild(createEl("li", "home-feature-item", feat));
        });
        body.appendChild(featList);
      }

      const footer = createEl("div", "home-card-footer");
      const enquireBtn = createEl("button", "btn btn-card", "Enquire About This Home");
      enquireBtn.type = "button";
      enquireBtn.addEventListener("click", () => selectHomeForEnquiry(home));
      footer.appendChild(enquireBtn);
      body.appendChild(footer);

      card.appendChild(body);
      grid.appendChild(card);
    });
  }

  /* -------------------------------------------------------------------------
     4. Our Work Gallery & Category Filters
     ------------------------------------------------------------------------- */
  let activeWorkFilter = "all";

  function getFilteredWorkItems(filterId) {
    const items = data.workGallery?.items || [];
    if (filterId === "all") return items;
    if (filterId === "video") return items.filter((item) => item.type === "video");
    return items.filter((item) => item.category === filterId);
  }

  function renderWorkFilters() {
    const filterBar = document.getElementById("work-filters");
    if (!filterBar || !Array.isArray(data.workGallery?.filters)) return;
    filterBar.replaceChildren();

    data.workGallery.filters.forEach((filter) => {
      const count = getFilteredWorkItems(filter.id).length;
      const btn = createEl("button", "filter-btn");
      btn.type = "button";
      btn.setAttribute("aria-pressed", String(filter.id === activeWorkFilter));
      btn.appendChild(document.createTextNode(filter.label));
      btn.appendChild(createEl("span", "filter-count", `(${count})`));

      btn.addEventListener("click", () => {
        activeWorkFilter = filter.id;
        renderWorkFilters();
        renderWorkGrid();
      });

      filterBar.appendChild(btn);
    });
  }

  function renderWorkGrid() {
    const grid = document.getElementById("work-grid");
    if (!grid) return;
    grid.replaceChildren();

    const filteredItems = getFilteredWorkItems(activeWorkFilter);

    filteredItems.forEach((item, index) => {
      const card = createEl("article", "work-card");

      const trigger = createEl("button", "work-media-trigger");
      trigger.type = "button";
      trigger.setAttribute(
        "aria-label",
        item.type === "video"
          ? `Open video clip preview: ${item.title}`
          : `Open project photo: ${item.title}`
      );

      if (item.type === "video") {
        if (item.mediaSrc) {
          const video = document.createElement("video");
          video.src = item.mediaSrc;
          if (item.posterSrc) video.poster = item.posterSrc;
          video.muted = true;
          video.playsInline = true;
          video.preload = "metadata";
          trigger.appendChild(video);
        } else if (item.posterSrc) {
          const poster = document.createElement("img");
          poster.src = item.posterSrc;
          poster.alt = "";
          poster.loading = "lazy";
          trigger.appendChild(poster);
        }

        const overlay = createEl("div", "video-placeholder-overlay");
        const playBadge = createEl("span", "play-badge");
        playBadge.appendChild(createSvgIcon(["M8 5l11 7-11 7V5Z"], 22, 22));
        overlay.appendChild(playBadge);
        overlay.appendChild(
          createEl(
            "span",
            "video-placeholder-label",
            item.mediaSrc ? "Play Short Video Clip" : "Video Clip Placeholder · Click to Preview"
          )
        );
        trigger.appendChild(overlay);
      } else {
        const img = document.createElement("img");
        img.src = item.mediaSrc;
        img.alt = item.title;
        img.loading = "lazy";
        img.width = 800;
        img.height = 600;
        trigger.appendChild(img);
      }

      const badges = createEl("div", "work-badges");
      const typeLabel =
        item.type === "video"
          ? `Video Clip${item.duration ? ` · ${item.duration}` : ""}`
          : "Photo";
      badges.appendChild(createEl("span", "work-type-pill", typeLabel));
      if (item.isPlaceholder) {
        badges.appendChild(createEl("span", "placeholder-pill", "Replaceable Media"));
      }
      trigger.appendChild(badges);

      trigger.addEventListener("click", () => {
        openLightbox(filteredItems, index, trigger);
      });

      card.appendChild(trigger);

      const body = createEl("div", "work-body");
      body.appendChild(createEl("span", "work-category", item.categoryLabel));
      body.appendChild(createEl("h3", "work-title", item.title));
      if (item.location) {
        body.appendChild(createEl("p", "work-location", item.location));
      }
      if (item.caption) {
        body.appendChild(createEl("p", "work-caption", item.caption));
      }
      card.appendChild(body);

      grid.appendChild(card);
    });
  }

  /* -------------------------------------------------------------------------
     5. Accessible Lightbox Modal
     ------------------------------------------------------------------------- */
  const lightbox = document.getElementById("media-lightbox");
  const lightboxCategory = document.getElementById("lightbox-category");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxStage = document.getElementById("lightbox-stage");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");
  const lightboxNavControls = document.getElementById("lightbox-nav-controls");

  let lightboxItems = [];
  let lightboxIndex = 0;
  let lastTriggerEl = null;

  function renderLightboxSlide() {
    const item = lightboxItems[lightboxIndex];
    if (!item || !lightboxStage) return;

    lightboxCategory.textContent = item.categoryLabel || "";
    lightboxTitle.textContent = item.title || "";
    lightboxCaption.textContent = item.caption || "";
    lightboxStage.replaceChildren();

    if (item.type === "video") {
      if (item.mediaSrc) {
        const video = document.createElement("video");
        video.src = item.mediaSrc;
        if (item.posterSrc) video.poster = item.posterSrc;
        video.controls = true;
        video.playsInline = true;
        lightboxStage.appendChild(video);
      } else {
        const box = createEl("div", "lightbox-video-placeholder");
        const iconWrap = createEl("span", "play-badge");
        iconWrap.appendChild(createSvgIcon(["M8 5l11 7-11 7V5Z"], 22, 22));
        box.appendChild(iconWrap);
        box.appendChild(createEl("h4", "", "Short Video Clip Placeholder"));
        box.appendChild(
          createEl(
            "p",
            "",
            "No video file has been supplied yet. Drop your .mp4 or .webm clip into assets/media/ and set its mediaSrc path in js/site-data.js to play it here."
          )
        );
        lightboxStage.appendChild(box);
      }
    } else {
      const img = document.createElement("img");
      img.src = item.mediaSrc;
      img.alt = item.title || "Project photo preview";
      lightboxStage.appendChild(img);
    }

    if (lightboxNavControls) {
      lightboxNavControls.hidden = lightboxItems.length <= 1;
    }
  }

  function openLightbox(items, startIndex, triggerEl) {
    if (!lightbox || !items.length) return;
    lightboxItems = items;
    lightboxIndex = startIndex;
    lastTriggerEl = triggerEl || document.activeElement;
    renderLightboxSlide();
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightboxStage.replaceChildren(); // stops any active video playback
    lightbox.hidden = true;
    document.body.style.overflow = "";
    if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
      lastTriggerEl.focus();
    }
  }

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightboxPrev) {
    lightboxPrev.addEventListener("click", () => {
      lightboxIndex = (lightboxIndex - 1 + lightboxItems.length) % lightboxItems.length;
      renderLightboxSlide();
    });
  }
  if (lightboxNext) {
    lightboxNext.addEventListener("click", () => {
      lightboxIndex = (lightboxIndex + 1) % lightboxItems.length;
      renderLightboxSlide();
    });
  }
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (lightbox && !lightbox.hidden) {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft" && lightboxItems.length > 1) {
        lightboxIndex = (lightboxIndex - 1 + lightboxItems.length) % lightboxItems.length;
        renderLightboxSlide();
      }
      if (e.key === "ArrowRight" && lightboxItems.length > 1) {
        lightboxIndex = (lightboxIndex + 1) % lightboxItems.length;
        renderLightboxSlide();
      }
      return;
    }

    if (e.key === "Escape" && mobileDrawer?.classList.contains("is-open")) {
      setMobileMenu(false);
    }
  });

  /* -------------------------------------------------------------------------
     6. About Section Rendering
     ------------------------------------------------------------------------- */
  function renderAbout() {
    const pillarsEl = document.getElementById("about-pillars");
    if (pillarsEl && Array.isArray(data.about?.pillars)) {
      pillarsEl.replaceChildren();
      data.about.pillars.forEach((pillar) => {
        const card = createEl("div", "pillar-card");
        card.appendChild(createEl("h3", "", pillar.title));
        card.appendChild(createEl("p", "", pillar.description));
        pillarsEl.appendChild(card);
      });
    }

    const profileList = document.getElementById("about-profile-list");
    if (profileList && Array.isArray(data.about?.profileFields)) {
      profileList.replaceChildren();
      data.about.profileFields.forEach((field) => {
        const row = createEl("div", "profile-row");
        row.appendChild(createEl("dt", "", field.label));
        row.appendChild(createEl("dd", "", field.value));
        profileList.appendChild(row);
      });
    }
  }

  /* -------------------------------------------------------------------------
     7. Mobile Menu Drawer & Active Section Navigation
     ------------------------------------------------------------------------- */
  const menuToggle = document.getElementById("menu-toggle");
  const mobileDrawer = document.getElementById("mobile-nav-drawer");

  function setMobileMenu(isOpen) {
    if (!menuToggle || !mobileDrawer) return;
    mobileDrawer.classList.toggle("is-open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    mobileDrawer.setAttribute("aria-hidden", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    document.body.style.overflow = isOpen ? "hidden" : "";
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", () => {
      const next = !mobileDrawer.classList.contains("is-open");
      setMobileMenu(next);
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMobileMenu(false));
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth >= 900 && mobileDrawer.classList.contains("is-open")) {
        setMobileMenu(false);
      }
    });
  }

  function setupScrollSpy() {
    const navLinks = Array.from(document.querySelectorAll(".desktop-nav .nav-link"));
    const sections = Array.from(document.querySelectorAll("main > section[id]"));
    if (!navLinks.length || !sections.length || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((sec) => observer.observe(sec));
  }

  /* -------------------------------------------------------------------------
     8. Enquiry Form Validation & Demo Confirmation
     ------------------------------------------------------------------------- */
  function setupEnquiryForm() {
    if (!enquiryForm) return;

    const nameInput = document.getElementById("enquiry-name");
    const phoneInput = document.getElementById("enquiry-phone");
    const msgInput = document.getElementById("enquiry-message");
    const errorName = document.getElementById("error-name");
    const errorPhone = document.getElementById("error-phone");
    const errorMsg = document.getElementById("error-message");
    const summaryList = document.getElementById("confirmation-summary");
    const resetBtn = document.getElementById("reset-enquiry-btn");

    function clearError(input, errorEl) {
      if (input) input.classList.remove("is-invalid");
      if (errorEl) errorEl.textContent = "";
    }

    [
      [nameInput, errorName],
      [phoneInput, errorPhone],
      [msgInput, errorMsg]
    ].forEach(([input, err]) => {
      if (!input) return;
      input.addEventListener("input", () => clearError(input, err));
    });

    enquiryForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const nameVal = nameInput.value.trim();
      const phoneVal = phoneInput.value.trim();
      const msgVal = msgInput.value.trim();

      let firstInvalid = null;

      if (nameVal.length < 2) {
        nameInput.classList.add("is-invalid");
        errorName.textContent = "Please enter your name.";
        firstInvalid = firstInvalid || nameInput;
      } else {
        clearError(nameInput, errorName);
      }

      const digitsOnly = phoneVal.replace(/\D/g, "");
      if (digitsOnly.length < 6) {
        phoneInput.classList.add("is-invalid");
        errorPhone.textContent = "Please enter a valid phone number (at least 6 digits).";
        firstInvalid = firstInvalid || phoneInput;
      } else {
        clearError(phoneInput, errorPhone);
      }

      if (msgVal.length < 5) {
        msgInput.classList.add("is-invalid");
        errorMsg.textContent = "Please enter a brief message so we know how to help.";
        firstInvalid = firstInvalid || msgInput;
      } else {
        clearError(msgInput, errorMsg);
      }

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      // Render demo confirmation summary safely via textContent
      summaryList.replaceChildren();
      const rows = [
        ["Name", nameVal],
        ["Phone Number", phoneVal],
        ...(activeHomeContext ? [["Home Enquired", `${activeHomeContext.name} (${activeHomeContext.location})`]] : []),
        ["Message", msgVal]
      ];

      rows.forEach(([label, val]) => {
        const row = createEl("div", "confirmation-summary-row");
        row.appendChild(createEl("dt", "", label));
        row.appendChild(createEl("dd", "", val));
        summaryList.appendChild(row);
      });

      enquiryForm.hidden = true;
      enquiryConfirmation.hidden = false;
      enquiryConfirmation.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        enquiryForm.reset();
        lastAutoMessage = "";
        activeHomeContext = null;
        if (selectedHomeBanner) selectedHomeBanner.hidden = true;
        clearError(nameInput, errorName);
        clearError(phoneInput, errorPhone);
        clearError(msgInput, errorMsg);
        enquiryConfirmation.hidden = true;
        enquiryForm.hidden = false;
        if (nameInput) nameInput.focus();
      });
    }
  }

  /* -------------------------------------------------------------------------
     Initialize Application
     ------------------------------------------------------------------------- */
  hydrateBoundText();
  setupCallButtons();
  renderHomes();
  renderWorkFilters();
  renderWorkGrid();
  renderAbout();
  setupScrollSpy();
  setupEnquiryForm();
})();
