(function () {
  const cfg = window.DM_CONFIG;
  if (!cfg) return;

  // Mobile Menu Toggle
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  menuToggle?.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle?.setAttribute("aria-expanded", "false");
    });
  });

  // Render Hero Stats
  const heroStats = document.getElementById("heroStats");
  if (heroStats) {
    heroStats.innerHTML = cfg.stats
      .map(
        (s) => `
        <div class="stat-item">
          <strong>${s.value}</strong>
          <span>${s.label}</span>
        </div>`
      )
      .join("");
  }

  // Render Videos
  const videoGrid = document.getElementById("videoGrid");
  if (videoGrid) {
    videoGrid.innerHTML = cfg.videos
      .map(
        (v) => `
        <a class="video-card" href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener">
          <div class="video-thumb">
            <img src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg" alt="${v.title}" loading="lazy" />
            <span class="video-duration">${v.duration}</span>
          </div>
          <div class="video-body">
            <span class="video-tag">${v.tag}</span>
            <h3>${v.title}</h3>
            <div class="video-meta">${v.views} • Watch on YouTube ↗</div>
          </div>
        </a>`
      )
      .join("");
  }

  // Render Playlists
  const playlistGrid = document.getElementById("playlistGrid");
  if (playlistGrid) {
    playlistGrid.innerHTML = cfg.playlists
      .map(
        (p) => `
        <a class="playlist-item" href="${p.url}" target="_blank" rel="noopener">
          <strong>${p.title}</strong>
          <span>${p.meta} ↗</span>
        </a>`
      )
      .join("");
  }

  // Track Switcher & Card
  const trackCard = document.getElementById("trackCard");
  const trackTabs = document.querySelectorAll(".track-tab");

  function renderTrack(trackKey) {
    const track = cfg.tracks[trackKey];
    if (!track || !trackCard) return;

    const ctaLabel = track.directJoinUrl ? "Join Free on Telegram" : "Join Target Series";
    const secondaryPriceHtml =
      track.launchPrice && track.launchPrice !== track.prePrice
        ? track.prePrice === "Free"
          ? `<span class="track-badge" style="margin:0">${track.launchPrice}</span>`
          : `<span class="price-old">${track.launchPrice}</span>`
        : "";

    trackCard.innerHTML = `
      <div>
        <span class="track-badge">${track.badge}</span>
        <h3>${track.title}</h3>
        <p class="track-sub">${track.subtitle}</p>
        <ul class="track-features">
          ${track.features.map((f) => `<li>${f}</li>`).join("")}
        </ul>
      </div>
      <div class="track-pricing-box">
        <div class="price-row">
          <span class="price-now">${track.prePrice}</span>
          ${secondaryPriceHtml}
        </div>
        <p class="price-note">${track.priceNote}</p>
        <div class="track-meta">
          <div><span>Duration</span><strong>${track.duration}</strong></div>
          <div><span>Starts</span><strong>${track.startDate}</strong></div>
          <div><span>Community</span><strong>Private / Telegram</strong></div>
        </div>
        <button class="btn btn-pink btn-full" id="joinTrackBtn">${ctaLabel}</button>
      </div>
    `;

    document.getElementById("joinTrackBtn")?.addEventListener("click", () => {
      if (track.directJoinUrl) {
        window.open(track.directJoinUrl, "_blank", "noopener");
      } else {
        openPrePaymentModal(track);
      }
    });
  }

  trackTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      trackTabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      renderTrack(tab.dataset.track);
    });
  });

  renderTrack("ssc");

  // Modal System
  const modalBackdrop = document.getElementById("modalBackdrop");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");
  const modalClose = document.getElementById("modalClose");

  function openModal(title, html) {
    modalTitle.textContent = title;
    modalBody.innerHTML = html;
    modalBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modalBackdrop.hidden = true;
    document.body.style.overflow = "";
  }

  modalClose?.addEventListener("click", closeModal);
  modalBackdrop?.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modalBackdrop.hidden) closeModal();
  });

  function openPrePaymentModal(track) {
    const hasRazorpay = Boolean(track.razorpayUrl && track.razorpayUrl.trim());
    const actionText = hasRazorpay
      ? "Proceed to Payment"
      : "Request Seat on Telegram (@Dm_unscripted)";

    openModal(
      "Before You Join — Quick Checklist",
      `
      <p><strong>${track.title}</strong> • <strong>${track.prePrice}</strong> (${track.duration})</p>
      <ol class="modal-steps">
        <li>Make sure <strong>Telegram</strong> is installed and logged in on your device.</li>
        <li>After payment, wait <strong>1–2 minutes</strong> without pressing Back for automatic Telegram redirect.</li>
        <li>If redirect fails, send your payment screenshot to <a href="mailto:${cfg.brand.email}"><strong>${cfg.brand.email}</strong></a> or via <a href="${cfg.brand.telegramMain}" target="_blank" rel="noopener"><strong>@Dm_unscripted</strong></a>.</li>
      </ol>
      <div class="check-group">
        <label class="check-label">
          <input type="checkbox" id="chkInstructions" />
          <span>I have read the Telegram &amp; redirect instructions above.</span>
        </label>
        <label class="check-label">
          <input type="checkbox" id="chkPolicy" />
          <span>I agree to the Terms &amp; Conditions, Refund Policy, and Disclaimer.</span>
        </label>
      </div>
      <button class="btn btn-pink btn-full" id="proceedEnrollBtn" disabled>${actionText}</button>
      `
    );

    const chk1 = document.getElementById("chkInstructions");
    const chk2 = document.getElementById("chkPolicy");
    const proceedBtn = document.getElementById("proceedEnrollBtn");

    function syncBtn() {
      proceedBtn.disabled = !(chk1.checked && chk2.checked);
    }

    chk1.addEventListener("change", syncBtn);
    chk2.addEventListener("change", syncBtn);

    proceedBtn.addEventListener("click", () => {
      const targetUrl = hasRazorpay ? track.razorpayUrl : cfg.brand.telegramMain;
      window.open(targetUrl, "_blank", "noopener");
      closeModal();
    });
  }

  document.getElementById("openHowToJoin")?.addEventListener("click", () => {
    openModal(
      "How to Join a Target Series",
      `
      <ol class="modal-steps">
        <li>Choose your exam track (<strong>SSC Exams</strong> or <strong>Railway Exams</strong>).</li>
        <li>Review the syllabus coverage, duration, and inclusions on the card.</li>
        <li>Click <strong>Join Target Series</strong> and confirm the pre-payment checklist.</li>
        <li>Complete checkout (once Razorpay is live) or register via <a href="${cfg.brand.telegramMain}" target="_blank" rel="noopener"><strong>@Dm_unscripted</strong></a>.</li>
        <li>Wait 1–2 minutes after payment for automatic Telegram group entry.</li>
        <li>For any issue, email <a href="mailto:${cfg.brand.email}"><strong>${cfg.brand.email}</strong></a>.</li>
      </ol>
      `
    );
  });

  // Policy Modals
  const POLICIES = {
    terms: {
      title: "Terms & Conditions",
      body: `<p>All Target Series schedules, curated booklists, and mentorship notes are for personal exam preparation only. Sharing paid group invites or redistributing private materials is strictly prohibited and may result in removal without refund.</p>`
    },
    refund: {
      title: "Refund Policy",
      body: `<p>Because digital study schedules and private Telegram community access are granted immediately upon enrollment, fees are generally non-refundable once group access is provided. Duplicate payment errors are resolved within 5–7 business days after emailing ${cfg.brand.email}.</p>`
    },
    disclaimer: {
      title: "Disclaimer",
      body: `<p>Deepali Mundhe Unscripted provides structured guidance, study targets, and strategy based on aspirant experience. Selection in SSC or Railway examinations depends on individual effort and official exam performance.</p>`
    }
  };

  document.querySelectorAll("[data-policy]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const p = POLICIES[btn.dataset.policy];
      if (p) openModal(p.title, p.body);
    });
  });

  // Contact Form
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");
  contactForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(contactForm);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const exam = String(data.get("exam") || "").trim();
    const tg = String(data.get("telegram") || "").trim();
    const message = String(data.get("message") || "").trim();

    if (!name || !email || !message) {
      formStatus.textContent = "Please fill in Name, Email, and Message.";
      return;
    }

    const subject = encodeURIComponent(`[DM Unscripted] Query from ${name} (${exam})`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nTarget Exam: ${exam}\nTelegram: ${tg || "N/A"}\n\nMessage:\n${message}`
    );

    formStatus.textContent = `Opening email draft to ${cfg.brand.email}...`;
    window.location.href = `mailto:${cfg.brand.email}?subject=${subject}&body=${body}`;
  });
})();
