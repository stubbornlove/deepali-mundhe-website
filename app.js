(function () {
  const cfg = window.DM_CONFIG;
  if (!cfg) return;

  // Mobile Menu
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  menuToggle?.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
  navLinks?.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle?.setAttribute("aria-expanded", "false");
    });
  });

  // Hero Bento Stats
  const heroStats = document.getElementById("heroStats");
  if (heroStats) {
    heroStats.innerHTML = cfg.stats
      .map(
        (s) => `
        <div class="stat-cell">
          <strong>${s.value}</strong>
          <span>${s.label}</span>
        </div>`
      )
      .join("");
  }

  // Interactive Weekly Self-Study Routine
  const SAMPLE_WEEK = {
    mon: {
      title: "Monday — Foundation & Vocab Kickoff",
      tasks: [
        { subj: "English", text: "30 Root Words + 20 OWS (Vocab Pro / BlackBook)" },
        { subj: "GK / GS", text: "Biology: Cell & Tissues + 1 Fatman MCQ Quiz Video" },
        { subj: "Quant", text: "Percentage Basics: 25 PYQ Drills (Tier 1)" },
        { subj: "Reasoning", text: "Coding-Decoding: 20 Mixed Questions (15 min timer)" }
      ]
    },
    tue: {
      title: "Tuesday — Grammar & Polity Core",
      tasks: [
        { subj: "English", text: "Subject-Verb Agreement Rules + 25 Error Spotting" },
        { subj: "GK / GS", text: "Polity Articles 1–51 + Topic-Wise MCQ Practice" },
        { subj: "Quant", text: "Profit & Loss: 25 Questions + Formula Sheet" },
        { subj: "Reading", text: "1 Editorial Passage + 5 Comprehension Questions" }
      ]
    },
    wed: {
      title: "Wednesday — Mid-Week Accuracy Check",
      tasks: [
        { subj: "English", text: "Idioms & Phrases (40) + Cloze Test (2 Sets)" },
        { subj: "GK / GS", text: "Modern History Timeline + 30 PYQ Revision" },
        { subj: "Quant", text: "Ratio & Proportion: 30 Speed Drills" },
        { subj: "Mini Mock", text: "25-Question Sectional English Test + Analysis" }
      ]
    },
    thu: {
      title: "Thursday — High-Weightage GK & Geometry",
      tasks: [
        { subj: "English", text: "Active-Passive Voice + 20 PYQ Sentences" },
        { subj: "GK / GS", text: "Static GK (Dances, Festivals, Awards) + Quiz" },
        { subj: "Quant", text: "Geometry Triangles Theorems + 20 Questions" },
        { subj: "Reasoning", text: "Number Series & Missing Number (25 Qs)" }
      ]
    },
    fri: {
      title: "Friday — Full PYQ & Weak-Topic Fix",
      tasks: [
        { subj: "English", text: "Para-jumbles (15 Sets) + Weekly Vocab Recall" },
        { subj: "GK / GS", text: "Chemistry & Physics Most-Asked SSC Questions" },
        { subj: "Quant", text: "Mixed Arithmetic Revision (25 Timed Qs)" },
        { subj: "Mistake Log", text: "Update Error Notebook for Saturday Revision" }
      ]
    },
    sat: {
      title: "Saturday — Full Mock + Unscripted Review",
      tasks: [
        { subj: "Full Mock", text: "1 Full-Length SSC / RRB Mock (60 Mins)" },
        { subj: "Analysis", text: "60-Min Deep Mock Analysis (Every Wrong/Skipped Q)" },
        { subj: "Revision", text: "Revise All Mon–Fri Mistake Notebook Entries" },
        { subj: "Study Vlog", text: "Reset Study Desk & Plan Next Week Targets" }
      ]
    }
  };

  let currentDay = "mon";
  const checkedMap = {};
  const plannerBoard = document.getElementById("plannerBoard");
  const dayTabs = document.querySelectorAll(".day-pill");

  function renderPlanner() {
    const day = SAMPLE_WEEK[currentDay];
    if (!day || !plannerBoard) return;

    const doneCount = day.tasks.filter((_, i) => checkedMap[`${currentDay}-${i}`]).length;

    plannerBoard.innerHTML = `
      <div class="planner-top">
        <h3>${day.title}</h3>
        <span class="planner-progress">${doneCount}/${day.tasks.length} Completed</span>
      </div>
      <div class="task-list">
        ${day.tasks
          .map((t, idx) => {
            const key = `${currentDay}-${idx}`;
            const isDone = Boolean(checkedMap[key]);
            return `
              <label class="task-item ${isDone ? "done" : ""}">
                <input type="checkbox" data-task-key="${key}" ${isDone ? "checked" : ""} />
                <div>
                  <span class="task-subj">${t.subj}</span>
                  <span class="task-text">${t.text}</span>
                </div>
              </label>`;
          })
          .join("")}
      </div>
    `;

    plannerBoard.querySelectorAll("input[data-task-key]").forEach((cb) => {
      cb.addEventListener("change", () => {
        checkedMap[cb.dataset.taskKey] = cb.checked;
        renderPlanner();
      });
    });
  }

  dayTabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      dayTabs.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentDay = btn.dataset.day;
      renderPlanner();
    });
  });

  renderPlanner();

  // Filterable Videos
  const VIDEO_CAT_MAP = {
    "SSC CGL 2027": "ssc",
    "SSC CHSL 2026": "ssc",
    "GK / GS": "ssc",
    "RRB NTPC 2026": "railway",
    "Book Review": "books",
    Comparison: "books"
  };

  const videoGrid = document.getElementById("videoGrid");
  const filterPills = document.querySelectorAll(".filter-pill");

  function renderVideos(filterKey) {
    if (!videoGrid) return;
    const filtered = cfg.videos.filter(
      (v) => filterKey === "all" || VIDEO_CAT_MAP[v.tag] === filterKey
    );
    videoGrid.innerHTML = filtered
      .map(
        (v) => `
        <a class="video-card" href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener">
          <div class="video-thumb">
            <img src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg" alt="${v.title}" loading="lazy" />
            <span class="video-dur">${v.duration}</span>
          </div>
          <div class="video-body">
            <span class="video-cat">${v.tag}</span>
            <h3>${v.title}</h3>
            <div class="video-foot">${v.views} • Watch on YouTube ↗</div>
          </div>
        </a>`
      )
      .join("");
  }

  filterPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      filterPills.forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      renderVideos(pill.dataset.filter);
    });
  });
  renderVideos("all");

  // Playlists
  const playlistGrid = document.getElementById("playlistGrid");
  if (playlistGrid) {
    playlistGrid.innerHTML = cfg.playlists
      .map(
        (p) => `
        <a class="playlist-card" href="${p.url}" target="_blank" rel="noopener">
          <strong>${p.title}</strong>
          <span>${p.meta} ↗</span>
        </a>`
      )
      .join("");
  }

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

  document.querySelectorAll("[data-policy]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openModal(
        "Disclaimer",
        `<p>Deepali Mundhe Unscripted shares personal aspirant routines, book reviews, and study strategies for SSC and Railway examinations. Results depend on individual effort and official exam performance.</p>`
      );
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

  // 3D Tilt & Specular Glare on Cards (Desktop Pointer)
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!prefersReduced) {
    function attach3DTilt(el) {
      el.addEventListener("pointermove", (e) => {
        if (e.pointerType !== "mouse") return;
        const rect = el.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        const rx = (0.5 - y) * 10;
        const ry = (x - 0.5) * 12;
        el.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
        el.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
        el.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
      });
      el.addEventListener("pointerleave", () => {
        el.style.transform = "";
      });
    }

    document.querySelectorAll(".bento-card, .book-card, .video-card").forEach(attach3DTilt);

    // Scroll Reveal 3D
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll(".planner-board, .book-card, .playlist-bar, .contact-form").forEach((el) => {
      el.classList.add("reveal-3d");
      observer.observe(el);
    });

    // Top Scroll Progress Bar
    const scrollProgress = document.getElementById("scrollProgress");
    window.addEventListener(
      "scroll",
      () => {
        if (!scrollProgress) return;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const pct = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0;
        scrollProgress.style.width = `${pct.toFixed(1)}%`;
      },
      { passive: true }
    );

    // Animated Stat Count-Up
    document.querySelectorAll(".stat-cell strong").forEach((el) => {
      const raw = el.textContent.trim();
      const match = raw.match(/^([\d.]+)(.*)$/);
      if (!match) return;
      const target = parseFloat(match[1]);
      const suffix = match[2];
      const hasDecimal = match[1].includes(".");
      const start = performance.now();
      const duration = 900;
      function tick(now) {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        const val = target * eased;
        el.textContent = (hasDecimal ? val.toFixed(2) : Math.round(val)) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }
})();
