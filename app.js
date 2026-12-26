// SevaPath GP3 — Main Application Controller
(function () {
  const STORAGE_KEY = "sevapath_gp3_v3";
  const I18N = window.SEVAPATH_I18N;
  const SERVICES = window.SEVAPATH_SERVICES;
  const SERVICE_ORDER = window.SEVAPATH_SERVICE_ORDER;

  const SVG_ICONS = {
    globe: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0D9488" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
    doc: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0D9488" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>',
    clock: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0D9488" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
    check: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0D9488" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',
    eye: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0D9488" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>',
    receipt: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0D9488" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 2v20l3-2 3 2 3-2 3 2 3-2 3 2V2z"/><line x1="8" y1="7" x2="16" y2="7"/><line x1="8" y1="11" x2="16" y2="11"/><line x1="8" y1="15" x2="12" y2="15"/></svg>'
  };

  let state = {
    step: 1,
    lang: "en",
    darkMode: false,
    fontScale: 1.0,
    service: "address",
    checksByService: {},
    centre: "",
    timingSlot: "",
    customTiming: "",
    note: "",
    missingReports: [],
    hasInteracted: false
  };

  let isSpeaking = false;

  function getT() {
    return I18N[state.lang] || I18N.en;
  }

  function getSvc() {
    const svcObj = SERVICES[state.service] || SERVICES.address;
    return svcObj[state.lang] || svcObj.en;
  }

  function getChecks() {
    const svc = getSvc();
    const n = svc.checklist.length;
    if (!Array.isArray(state.checksByService[state.service]) || state.checksByService[state.service].length !== n) {
      state.checksByService[state.service] = new Array(n).fill(false);
    }
    return state.checksByService[state.service];
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          state = { ...state, ...parsed };
          if (!SERVICES[state.service]) state.service = "address";
          if (!I18N[state.lang]) state.lang = "en";
          if (typeof state.fontScale !== "number") state.fontScale = 1.0;
        }
      }
    } catch (e) {}
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  function showToast(msg) {
    const t = document.getElementById("toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(window._toastTimer);
    window._toastTimer = setTimeout(() => t.classList.remove("show"), 2500);
  }

  function applyAppearance() {
    document.documentElement.classList.toggle("dark", Boolean(state.darkMode));
    document.documentElement.style.setProperty("--fs-scale", String(state.fontScale));
    document.documentElement.lang = state.lang;
    const btnTheme = document.getElementById("btn-theme");
    if (btnTheme) btnTheme.textContent = state.darkMode ? "☀️" : "🌙";
    const langSel = document.getElementById("lang-select");
    if (langSel) langSel.value = state.lang;
  }

  window.toggleDarkMode = function () {
    state.darkMode = !state.darkMode;
    saveState();
    applyAppearance();
  };

  window.changeFontSize = function (delta) {
    const next = Math.min(1.25, Math.max(0.88, +(state.fontScale + delta * 0.08).toFixed(2)));
    state.fontScale = next;
    saveState();
    applyAppearance();
  };

  window.setLang = function (lang) {
    if (!I18N[lang]) return;
    stopSpeech();
    state.lang = lang;
    saveState();
    applyAppearance();
    renderAll();
  };

  function stopSpeech() {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    isSpeaking = false;
    updateVoiceBtn();
  }

  function updateVoiceBtn() {
    const t = getT();
    const btn = document.getElementById("btn-voice");
    const lbl = document.getElementById("voice-lbl");
    if (!btn || !lbl) return;
    btn.classList.toggle("speaking", isSpeaking);
    lbl.textContent = isSpeaking ? t.voice_stop : t.voice_listen;
  }

  window.toggleVoiceGuidance = function () {
    const t = getT();
    if (!("speechSynthesis" in window)) {
      showToast(t.toast_voice_na);
      return;
    }
    if (isSpeaking) {
      stopSpeech();
      return;
    }
    const svc = getSvc();
    let speechText = "";
    if (state.step === 1) {
      speechText = `${t.hero_title} ${t.hero_lead}`;
    } else if (state.step === 2) {
      speechText = `${t.s2_title}. ${svc.title}. ${svc.overview} ${svc.caution}`;
    } else if (state.step === 3) {
      const cats = svc.docRows.map((r) => `${r[0]}: ${r[2]}`).join(". ");
      speechText = `${t.s3_title}. ${svc.title}. ${cats}`;
    } else if (state.step === 4) {
      const stepsTxt = svc.steps.map((s, idx) => `${idx + 1}. ${s[0]}. ${s[1]}`).join(" ");
      speechText = `${t.s4_title}. ${stepsTxt}`;
    } else if (state.step === 5) {
      const checks = getChecks();
      const done = checks.filter(Boolean).length;
      speechText = `${t.s5_title}. ${t.of_total(done, checks.length)}. ${svc.checklist.map((c) => c[0]).join(". ")}`;
    } else {
      speechText = `${t.s6_title}. ${svc.title}. ${document.getElementById("sum-score-badge").textContent}`;
    }

    const utter = new SpeechSynthesisUtterance(speechText);
    utter.lang = t.speech_lang || "en-IN";
    utter.rate = 0.96;
    utter.onend = () => {
      isSpeaking = false;
      updateVoiceBtn();
    };
    utter.onerror = () => {
      isSpeaking = false;
      updateVoiceBtn();
    };
    window.speechSynthesis.cancel();
    isSpeaking = true;
    updateVoiceBtn();
    window.speechSynthesis.speak(utter);
  };

  window.goToStep = function (stepNum) {
    stopSpeech();
    state.step = stepNum;
    if (stepNum > 1) state.hasInteracted = true;
    saveState();

    document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
    const target = document.getElementById("view-" + stepNum);
    if (target) target.classList.add("active");

    for (let i = 1; i <= 6; i++) {
      const d = document.getElementById("dnav-" + i);
      if (d) d.classList.toggle("active", i === stepNum);
    }

    document.querySelectorAll(".mob-nav-btn").forEach((b) => b.classList.remove("active"));
    if (stepNum === 1) document.getElementById("mnav-1").classList.add("active");
    else if (stepNum >= 2 && stepNum <= 4) document.getElementById("mnav-4").classList.add("active");
    else if (stepNum === 5) document.getElementById("mnav-5").classList.add("active");
    else if (stepNum === 6) document.getElementById("mnav-6").classList.add("active");

    renderAll();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  window.resumeSaved = function () {
    const checks = getChecks();
    const done = checks.filter(Boolean).length;
    goToStep(done > 0 ? 5 : 3);
  };

  window.selectService = function (key) {
    if (!SERVICES[key]) return;
    state.service = key;
    state.hasInteracted = true;
    saveState();
    renderAll();
  };

  window.toggleCheck = function (idx) {
    const checks = getChecks();
    checks[idx] = !checks[idx];
    state.hasInteracted = true;
    saveState();
    renderChecklistAndSummary();
  };

  window.updateTimingSlot = function (val) {
    state.timingSlot = val;
    state.hasInteracted = true;
    saveState();
    const cw = document.getElementById("custom-timing-wrap");
    if (cw) cw.style.display = val === "custom" ? "block" : "none";
    renderSummaryOnly();
  };

  window.updateNotes = function () {
    state.centre = document.getElementById("input-centre").value.trim();
    state.customTiming = document.getElementById("input-custom-timing").value.trim();
    state.note = document.getElementById("input-note").value.trim();
    state.hasInteracted = true;
    saveState();
    renderSummaryOnly();
  };

  function getSelectedTimingText() {
    const t = getT();
    if (state.timingSlot === "custom") {
      return state.customTiming || t.tbc;
    }
    return state.timingSlot || t.tbc;
  }

  window.openJargonModal = function (key) {
    const t = getT();
    const item = t.jargon[key];
    if (!item) return;
    document.getElementById("jargon-modal-title").textContent = item.term;
    document.getElementById("jargon-modal-body").textContent = item.def;
    document.getElementById("jargon-modal").classList.add("open");
  };

  window.closeJargonModal = function () {
    document.getElementById("jargon-modal").classList.remove("open");
  };

  window.openMissingCentreModal = function () {
    document.getElementById("centre-modal").classList.add("open");
  };

  window.closeMissingCentreModal = function () {
    document.getElementById("centre-modal").classList.remove("open");
  };

  window.submitMissingCentre = function (e) {
    e.preventDefault();
    const entry = {
      city: document.getElementById("mc-city").value.trim(),
      locality: document.getElementById("mc-locality").value.trim(),
      name: document.getElementById("mc-name").value.trim(),
      issue: document.getElementById("mc-issue").value.trim(),
      ts: new Date().toISOString()
    };
    state.missingReports.push(entry);
    saveState();
    e.target.reset();
    closeMissingCentreModal();
    showToast(getT().mc_toast);
  };

  function setText(id, val) {
    const el = document.getElementById(id);
    if (el && val !== undefined) el.textContent = val;
  }

  function setHtml(id, val) {
    const el = document.getElementById(id);
    if (el && val !== undefined) el.innerHTML = val;
  }

  function renderAll() {
    const t = getT();
    const svc = getSvc();
    const checks = getChecks();

    // Global nav & buttons
    setText("brand-tagline", t.brand_tagline);
    document.querySelectorAll("[data-t]").forEach((el) => {
      const k = el.getAttribute("data-t");
      if (t[k]) el.textContent = t[k];
    });
    updateVoiceBtn();

    // Inline workspace progress (Steps 2-6)
    const wp = document.getElementById("workspace-progress");
    if (state.step >= 2) {
      wp.style.display = "block";
      const rem = 6 - state.step;
      setText("progress-badge", t.step_badge(state.step, rem));
      setText("progress-next", rem > 0 ? t.step_next(t.step_names[state.step]) : t.step_final);
      document.getElementById("progress-fill").style.width = `${(state.step / 6) * 100}%`;
    } else {
      wp.style.display = "none";
    }

    // Step 1: Home & Resume banner
    const rb = document.getElementById("resume-banner");
    const doneCnt = checks.filter(Boolean).length;
    if (state.hasInteracted || doneCnt > 0 || state.centre) {
      rb.style.display = "flex";
      setText("resume-title", t.resume_title);
      setText("resume-sub", t.resume_sub(svc.title, doneCnt, checks.length));
      setText("btn-resume", t.btn_resume);
    } else {
      rb.style.display = "none";
    }

    setText("hero-tag", t.brand_tagline);
    setText("hero-title", t.hero_title);
    setText("hero-lead", t.hero_lead);
    setText("btn-start-prep", t.btn_start_prep);
    setText("btn-jump-check", t.btn_jump_check);
    setText("pill-1", t.pill_1);
    setText("pill-2", t.pill_2);
    setText("pill-3", t.pill_3);
    setText("home-roadmap-kicker", t.roadmap_kicker);
    setText("home-roadmap-title", t.roadmap_title);
    setText("rm-1-t", t.rm_1_t); setText("rm-1-d", t.rm_1_d);
    setText("rm-2-t", t.rm_2_t); setText("rm-2-d", t.rm_2_d);
    setText("rm-3-t", t.rm_3_t); setText("rm-3-d", t.rm_3_d);
    setHtml("home-disclaimer", t.home_disclaimer);

    // Step 2: 8-Service Dropdown & Overview Card
    setText("s2-kicker", t.s2_kicker);
    setText("s2-title", t.s2_title);
    setText("s2-helper", t.s2_helper);
    setText("lbl-svc-dropdown", t.lbl_svc_dropdown);

    const dd = document.getElementById("service-dropdown");
    dd.innerHTML = SERVICE_ORDER.map((k) => {
      const s = SERVICES[k][state.lang] || SERVICES[k].en;
      return `<option value="${k}" ${k === state.service ? "selected" : ""}>${s.title}</option>`;
    }).join("");

    document.getElementById("quick-service-chips").innerHTML = SERVICE_ORDER.map((k) => {
      const s = SERVICES[k][state.lang] || SERVICES[k].en;
      return `<button type="button" class="chip-btn ${k === state.service ? "active" : ""}" onclick="selectService('${k}')">${s.title}</button>`;
    }).join("");

    document.getElementById("service-overview-card").innerHTML = `
      <h3 style="font-size:1.25rem;margin-bottom:6px;">${svc.title}</h3>
      <p style="margin:0 0 12px;color:var(--text-muted);">${svc.overview}</p>
      <div class="meta-badges">
        <span class="meta-badge emerald">${t.lbl_fee}: ${svc.fee}</span>
        <span class="meta-badge">${t.lbl_mode}: ${svc.mode}</span>
      </div>
      <div style="font-size:0.84rem;color:var(--text-subtle);margin-bottom:10px;">${t.lbl_fee_note}</div>
      <div class="alert-red" style="margin-top:8px;"><strong>${t.must_check}</strong>${svc.caution}</div>
    `;

    // Step 3: Table, Jargon, Rejections, Special Cases, Official Links
    setText("s3-kicker", t.s3_kicker);
    setText("s3-title", t.s3_title);
    setText("verified-date-pill", t.verified_pill);
    setText("special-verified", t.verified_pill);
    setHtml("s3-context-strip", `<strong>${t.sum_lbl_svc}:</strong> ${svc.title} &nbsp;•&nbsp; ${svc.mode}`);
    setText("th-cat", t.th_cat);
    setText("th-ex", t.th_ex);
    setText("th-rule", t.th_rule);
    setText("btn-to-guide-clear", t.btn_to_guide_clear);

    document.getElementById("req-table-body").innerHTML = svc.docRows.map((row) => {
      const [cat, jKey, examples, rule] = row;
      const jBtn = t.jargon[jKey]
        ? `<button type="button" class="jargon-btn" onclick="openJargonModal('${jKey}')" aria-label="Explain ${cat}">i</button>`
        : "";
      const exHtml = examples.map((ex) => `<span class="doc-ex-pill">📄 ${ex}</span>`).join("");
      return `
        <tr>
          <td data-label="${t.th_cat}"><strong>${cat}</strong> ${jBtn}</td>
          <td data-label="${t.th_ex}"><div class="doc-ex-list">${exHtml}</div></td>
          <td data-label="${t.th_rule}">${rule}</td>
        </tr>
      `;
    }).join("");

    setText("jargon-heading", t.jargon_heading);
    document.getElementById("jargon-chips").innerHTML = Object.keys(t.jargon).map((jk) => {
      return `<button type="button" class="jargon-chip" onclick="openJargonModal('${jk}')">${t.jargon[jk].term} <span style="color:var(--primary);">ⓘ</span></button>`;
    }).join("");

    setHtml("rejection-card", `<strong>${t.rejection_heading}</strong><ul style="margin:8px 0 0;padding-left:20px;">${t.rejections.map((r) => `<li style="margin-bottom:5px;">${r}</li>`).join("")}</ul>`);

    setText("special-heading", t.special_heading);
    document.getElementById("special-cases-list").innerHTML = t.special_cases.map((sc) => `
      <details class="accordion-item">
        <summary>${sc[0]}</summary>
        <div class="accordion-body">${sc[1]}</div>
      </details>
    `).join("");

    setText("official-badge", t.official_badge);
    setText("official-title", t.official_title);
    setText("official-desc", t.official_desc);
    document.getElementById("official-links-container").innerHTML = t.official_links.map((lk) => `
      <a class="official-link" href="${lk[2]}" target="_blank" rel="noopener noreferrer">
        <div>
          ${lk[0]}
          <small>${lk[1]}</small>
        </div>
        <span class="ext-badge">↗</span>
      </a>
    `).join("");

    // Step 4: 6-Step Read-Only Visual Process Guide & FAQ
    setText("s4-kicker", t.s4_kicker);
    setText("s4-title", t.s4_title);
    setText("s4-lead", t.s4_lead);
    setHtml("s4-timing-reminder", t.timing_reminder);
    setText("qa-heading", t.qa_heading);
    setText("faq-heading", t.faq_heading);

    document.getElementById("visual-steps-grid").innerHTML = svc.steps.map((st, idx) => {
      const [title, desc, must, iconKey] = st;
      const badge = must ? `<span class="must-check-pill">${t.must_check}</span>` : "";
      return `
        <div class="step-info-card">
          <div class="step-svg-box">${SVG_ICONS[iconKey] || SVG_ICONS.doc}</div>
          <div>
            <div style="font-weight:800;font-size:1.02rem;color:var(--text-heading);margin-bottom:4px;">${idx + 1}. ${title}${badge}</div>
            <p style="margin:0;color:var(--text-muted);font-size:0.93rem;">${desc}</p>
          </div>
        </div>
      `;
    }).join("");

    document.getElementById("counter-qa-list").innerHTML = svc.questions.map((q) => `<li style="margin-bottom:6px;">${q}</li>`).join("");
    document.getElementById("faq-accordion").innerHTML = t.faqs.map((fq) => `
      <details class="accordion-item">
        <summary>${fq[0]}</summary>
        <div class="accordion-body">${fq[1]}</div>
      </details>
    `).join("");

    // Step 5 Labels & Notes
    setText("s5-kicker", t.s5_kicker);
    setText("s5-title", t.s5_title);
    setText("s5-lead", t.s5_lead);
    setText("chk-progress-title", t.chk_progress_title);
    setHtml("s5-disclaimer", t.s5_disclaimer);
    setText("notes-title", t.notes_title);
    setText("notes-sub", t.notes_sub);
    setText("lbl-centre", t.lbl_centre);
    setText("lbl-timing", t.lbl_timing);
    setText("lbl-custom-timing", t.lbl_custom_timing);
    setText("lbl-note", t.lbl_note);
    setText("btn-missing-centre", t.btn_missing_centre);

    // Missing Centre Modal strings
    setText("centre-modal-title", t.mc_title);
    setText("centre-modal-desc", t.mc_desc);
    setText("lbl-mc-city", t.mc_city);
    setText("lbl-mc-loc", t.mc_loc);
    setText("lbl-mc-name", t.mc_name);
    setText("lbl-mc-issue", t.mc_issue);
    setText("btn-mc-cancel", t.mc_cancel);
    setText("btn-mc-submit", t.mc_submit);

    const ic = document.getElementById("input-centre");
    const ict = document.getElementById("input-custom-timing");
    const inote = document.getElementById("input-note");
    ic.placeholder = t.ph_centre;
    ict.placeholder = t.ph_custom_timing;
    inote.placeholder = t.ph_note;
    if (document.activeElement !== ic) ic.value = state.centre;
    if (document.activeElement !== ict) ict.value = state.customTiming;
    if (document.activeElement !== inote) inote.value = state.note;

    const selTim = document.getElementById("select-timing");
    selTim.innerHTML = t.timing_options.map(([val, lbl]) => `<option value="${val}" ${val === state.timingSlot ? "selected" : ""}>${lbl}</option>`).join("");
    document.getElementById("custom-timing-wrap").style.display = state.timingSlot === "custom" ? "block" : "none";

    // Step 6 Labels
    setText("s6-kicker", t.s6_kicker);
    setText("s6-title", t.s6_title);
    setText("sum-lbl-svc", t.sum_lbl_svc);
    setText("sum-ok-head", t.sum_ok_head);
    setText("sum-pend-head", t.sum_pend_head);
    setHtml("sum-urn-box", t.sum_urn_box);
    setHtml("sum-disclaimer", t.sum_disclaimer);
    setText("btn-dl-pdf", t.btn_dl_pdf);
    setText("btn-print-dir", t.btn_print_dir);
    setText("btn-share-wa", t.btn_share_wa);
    setText("btn-share-fam", t.btn_share_fam);
    setText("btn-copy-sum", t.btn_copy_sum);
    setText("btn-dl-txt", t.btn_dl_txt);

    renderChecklistAndSummary();
  }

  function renderChecklistAndSummary() {
    const t = getT();
    const svc = getSvc();
    const checks = getChecks();
    const total = checks.length;
    const done = checks.filter(Boolean).length;

    setText("chk-count-pill", t.of_total(done, total));
    document.getElementById("chk-progress-fill").style.width = `${(done / total) * 100}%`;
    setText("chk-sub-status", done === 0 ? t.chk_zero : (done < total ? t.chk_rem(total - done) : t.chk_all));

    document.getElementById("checklist-items").innerHTML = svc.checklist.map((item, idx) => {
      const [label, isEssential] = item;
      const isChk = checks[idx];
      const tag = isEssential ? `<span class="essential-tag">${t.essential_lbl}</span>` : "";
      return `
        <div class="check-item ${isChk ? "checked" : ""}" onclick="toggleCheck(${idx})" role="checkbox" aria-checked="${isChk}" tabindex="0" onkeydown="if(event.key==='Enter'||event.key===' '){toggleCheck(${idx});event.preventDefault();}">
          <div class="chk-box">${isChk ? "✓" : ""}</div>
          <div>
            ${tag}<strong style="font-size:0.98rem;">${label}</strong>
          </div>
        </div>
      `;
    }).join("");

    // Live Missed-Item Discrepancy Warning
    const missingEss = svc.checklist
      .map((c, i) => ({ label: c[0], ess: c[1], ok: checks[i] }))
      .filter((x) => x.ess && !x.ok);

    const disc = document.getElementById("discrepancy-banner");
    const sumDisc = document.getElementById("sum-discrepancy");
    if (missingEss.length > 0) {
      const html = `<strong>${t.discrepancy_title}</strong><ul style="margin:6px 0 0;padding-left:20px;">${missingEss.map((m) => `<li>${m.label}</li>`).join("")}</ul>`;
      disc.innerHTML = html;
      disc.style.display = "block";
      sumDisc.innerHTML = html;
      sumDisc.style.display = "block";
    } else {
      disc.style.display = "none";
      sumDisc.style.display = "none";
    }

    renderSummaryOnly();
  }

  function renderSummaryOnly() {
    const t = getT();
    const svc = getSvc();
    const checks = getChecks();
    const done = checks.filter(Boolean).length;
    const total = checks.length;

    setText("sum-score-badge", t.ready_badge(done, total));
    setText("sum-svc-name", svc.title);
    setText("sum-fee-val", svc.fee);
    setText("sum-centre-val", `${state.centre || t.tbc} • ${getSelectedTimingText()}`);

    const okItems = [];
    const pendItems = [];
    svc.checklist.forEach((c, i) => {
      if (checks[i]) okItems.push(c[0]);
      else pendItems.push(c[0]);
    });

    document.getElementById("sum-ok-list").innerHTML = okItems.length
      ? okItems.map((x) => `<li>${x}</li>`).join("")
      : `<li>${t.sum_none_ok}</li>`;

    document.getElementById("sum-pend-list").innerHTML = pendItems.length
      ? pendItems.map((x) => `<li>${x}</li>`).join("")
      : `<li>${t.sum_none_pend}</li>`;

    const plainText = buildSummaryPlainText();
    document.getElementById("print-sheet-body").textContent = plainText;
  }

  function buildSummaryPlainText() {
    const t = getT();
    const svc = getSvc();
    const checks = getChecks();
    const done = checks.filter(Boolean).length;

    const lines = [
      "SEVAPATH — PRE-VISIT PREPARATION SUMMARY",
      "Team 6 • IIT Madras BS Degree (BSMS4002) • Clear Steps. Confident Visits.",
      "========================================================================",
      `${t.sum_lbl_svc}: ${svc.title}`,
      `${t.chk_progress_title}: ${t.ready_badge(done, checks.length)}`,
      `${t.lbl_fee}: ${svc.fee}`,
      `${t.lbl_centre}: ${state.centre || t.tbc}`,
      `${t.lbl_timing}: ${getSelectedTimingText()}`,
      ...(state.note ? [`${t.lbl_note}: ${state.note}`] : []),
      "",
      `${t.sum_ok_head}:`,
      ...(checks.some(Boolean)
        ? svc.checklist.filter((_, i) => checks[i]).map((c) => `  [✓] ${c[0]}`)
        : [`  - ${t.sum_none_ok}`]),
      "",
      `${t.sum_pend_head}:`,
      ...(checks.some((x) => !x)
        ? svc.checklist.filter((_, i) => !checks[i]).map((c) => `  [ ] ${c[0]}`)
        : [`  - ${t.sum_none_pend}`]),
      "",
      "OFFICIAL UIDAI SOURCES (Last Verified: 20 Dec 2026):",
      "  • Documents: https://uidai.gov.in/en/my-aadhaar/update-your-aadhaar.html",
      "  • Appointments: https://appointments.uidai.gov.in/",
      "  • Portal & URN Tracking: https://myaadhaar.uidai.gov.in/ | Helpline: 1947",
      "",
      "POST-VISIT NOTE: Official fee receipt & URN Acknowledgement Slip are issued",
      "physically at the Aadhaar centre counter (not inside SevaPath).",
      "",
      "DISCLAIMER: Independent student project — NOT an official UIDAI website."
    ];
    return lines.join("\n");
  }

  // Render crisp A4 PDF via Canvas (supports EN, HI, TA, BN, MR Unicode cleanly!) + jsPDF
  window.downloadRealPDF = function () {
    const t = getT();
    const svc = getSvc();
    const checks = getChecks();
    const done = checks.filter(Boolean).length;
    const jsPDFCtor = window.jspdf && window.jspdf.jsPDF;

    if (!jsPDFCtor) {
      window.print();
      return;
    }

    const canvas = document.createElement("canvas");
    canvas.width = 1240;
    canvas.height = 1754;
    const ctx = canvas.getContext("2d");

    // White A4 background
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Header band
    ctx.fillStyle = "#13293D";
    ctx.fillRect(0, 0, canvas.width, 150);
    ctx.fillStyle = "#0D9488";
    ctx.fillRect(0, 150, canvas.width, 10);

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "bold 42px 'Plus Jakarta Sans', 'Inter', 'Noto Sans Devanagari', sans-serif";
    ctx.fillText("SevaPath — Pre-Visit Summary", 60, 74);
    ctx.fillStyle = "#5EEAD4";
    ctx.font = "bold 22px 'Inter', 'Noto Sans Devanagari', sans-serif";
    ctx.fillText("Clear Steps. Confident Visits.  •  Team 6 (IIT Madras BS Degree)", 60, 118);

    function wrapLines(text, maxW, font) {
      ctx.font = font;
      const words = String(text).split(/\s+/);
      const out = [];
      let cur = "";
      for (const w of words) {
        const test = cur ? cur + " " + w : w;
        if (ctx.measureText(test).width > maxW && cur) {
          out.push(cur);
          cur = w;
        } else {
          cur = test;
        }
      }
      if (cur) out.push(cur);
      return out;
    }

    let y = 215;
    // Service & Score Card
    ctx.fillStyle = "#F1F5F9";
    ctx.fillRect(60, y, 1120, 185);
    ctx.fillStyle = "#13293D";
    ctx.font = "bold 28px 'Inter', 'Noto Sans Devanagari', sans-serif";
    ctx.fillText(`${t.sum_lbl_svc}: ${svc.title}`, 85, y + 46);
    ctx.fillStyle = "#059669";
    ctx.font = "bold 24px 'Inter', 'Noto Sans Devanagari', sans-serif";
    ctx.fillText(`${t.chk_progress_title}: ${t.ready_badge(done, checks.length)}   |   ${svc.fee}`, 85, y + 90);
    ctx.fillStyle = "#334155";
    ctx.font = "21px 'Inter', 'Noto Sans Devanagari', sans-serif";
    ctx.fillText(`${t.lbl_centre}: ${state.centre || t.tbc}`, 85, y + 130);
    ctx.fillText(`${t.lbl_timing}: ${getSelectedTimingText()}`, 85, y + 162);
    y += 220;

    // Missing Essential Warning if any
    const missingEss = svc.checklist.filter((c, i) => c[1] && !checks[i]);
    if (missingEss.length > 0) {
      ctx.fillStyle = "#FEF2F2";
      ctx.fillRect(60, y, 1120, 52 + missingEss.length * 32);
      ctx.fillStyle = "#DC2626";
      ctx.fillRect(60, y, 8, 52 + missingEss.length * 32);
      ctx.fillStyle = "#991B1B";
      ctx.font = "bold 22px 'Inter', 'Noto Sans Devanagari', sans-serif";
      ctx.fillText(t.discrepancy_title, 88, y + 36);
      ctx.font = "20px 'Inter', 'Noto Sans Devanagari', sans-serif";
      missingEss.forEach((m, i) => {
        ctx.fillText(`• ${m[0]}`, 96, y + 68 + i * 30);
      });
      y += 78 + missingEss.length * 32;
    }

    // Completed Checks
    ctx.fillStyle = "#065F46";
    ctx.font = "bold 24px 'Inter', 'Noto Sans Devanagari', sans-serif";
    ctx.fillText(t.sum_ok_head, 60, y);
    y += 34;
    const okList = svc.checklist.filter((_, i) => checks[i]).map((c) => `✓ ${c[0]}`);
    const okDisp = okList.length ? okList : [`- ${t.sum_none_ok}`];
    okDisp.forEach((item) => {
      wrapLines(item, 1100, "20px 'Inter', 'Noto Sans Devanagari', sans-serif").forEach((ln) => {
        ctx.fillStyle = "#1E293B";
        ctx.fillText(ln, 76, y);
        y += 28;
      });
    });

    y += 18;
    // Pending Checks
    ctx.fillStyle = "#92400E";
    ctx.font = "bold 24px 'Inter', 'Noto Sans Devanagari', sans-serif";
    ctx.fillText(t.sum_pend_head, 60, y);
    y += 34;
    const pList = svc.checklist.filter((_, i) => !checks[i]).map((c) => `! ${c[0]}`);
    const pDisp = pList.length ? pList : [`✓ ${t.sum_none_pend}`];
    pDisp.forEach((item) => {
      wrapLines(item, 1100, "20px 'Inter', 'Noto Sans Devanagari', sans-serif").forEach((ln) => {
        ctx.fillStyle = "#1E293B";
        ctx.fillText(ln, 76, y);
        y += 28;
      });
    });

    // Bottom Official Links + Disclaimer Box
    const footY = 1480;
    ctx.fillStyle = "#EFF6FF";
    ctx.fillRect(60, footY, 1120, 115);
    ctx.fillStyle = "#1E40AF";
    ctx.font = "bold 20px 'Inter', 'Noto Sans Devanagari', sans-serif";
    ctx.fillText("Official UIDAI Verification (Last Verified: 20 Dec 2026):", 84, footY + 34);
    ctx.font = "19px 'Inter', sans-serif";
    ctx.fillText("uidai.gov.in  •  appointments.uidai.gov.in  •  myaadhaar.uidai.gov.in  •  Helpline: 1947", 84, footY + 68);
    ctx.fillText("Note: Official fee receipt & URN Acknowledgement Slip are issued physically at the centre.", 84, footY + 98);

    ctx.fillStyle = "#FEF2F2";
    ctx.fillRect(60, 1615, 1120, 80);
    ctx.fillStyle = "#991B1B";
    ctx.font = "bold 18px 'Inter', 'Noto Sans Devanagari', sans-serif";
    ctx.fillText("Independent Student Project (Team 6 • IIT Madras BS Degree) — NOT an official UIDAI portal.", 84, 1650);
    ctx.font = "17px 'Inter', 'Noto Sans Devanagari', sans-serif";
    ctx.fillText("Zero personal ID data collected or stored. Confirm final rules on official UIDAI channels.", 84, 1680);

    const doc = new jsPDFCtor({ orientation: "portrait", unit: "mm", format: "a4" });
    const imgData = canvas.toDataURL("image/png");
    doc.addImage(imgData, "PNG", 0, 0, 210, 297);
    doc.save(`SevaPath_${state.service}_Visit_Summary.pdf`);
    showToast(t.toast_pdf);
  };

  window.printSummary = function () {
    document.getElementById("print-sheet-body").textContent = buildSummaryPlainText();
    window.print();
  };

  window.shareViaWhatsApp = function () {
    const txt = buildSummaryPlainText();
    const url = "https://wa.me/?text=" + encodeURIComponent(txt);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  window.shareWithFamily = async function () {
    const txt = buildSummaryPlainText();
    if (navigator.share) {
      try {
        await navigator.share({ title: "SevaPath Visit Summary", text: txt });
        return;
      } catch (e) {}
    }
    window.shareViaWhatsApp();
  };

  window.copySummary = function () {
    const txt = buildSummaryPlainText();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(() => showToast(getT().toast_copied));
    }
  };

  window.downloadTextSummary = function () {
    const blob = new Blob([buildSummaryPlainText()], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `SevaPath_${state.service}_Visit_Summary.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast(getT().toast_txt);
  };

  window.resetApp = function () {
    stopSpeech();
    const lang = state.lang;
    const darkMode = state.darkMode;
    const fontScale = state.fontScale;
    state = {
      step: 1,
      lang,
      darkMode,
      fontScale,
      service: "address",
      checksByService: {},
      centre: "",
      timingSlot: "",
      customTiming: "",
      note: "",
      missingReports: [],
      hasInteracted: false
    };
    saveState();
    goToStep(1);
    showToast(getT().toast_reset);
  };

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeJargonModal();
      closeMissingCentreModal();
    }
  });

  // Initialize
  loadState();
  applyAppearance();
  goToStep(state.step || 1);
})();