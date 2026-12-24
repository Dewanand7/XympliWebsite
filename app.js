/**
 * Xympli — Interactive Application Logic
 * Zero dependencies. Persists submitted service requests in localStorage.
 */

(function () {
  "use strict";

  const DATA = window.EDI_DATA;
  const STORAGE_KEY = "xympli_edi_requests_v1";

  const state = {
    activeHeroDoc: "850",
    activeHeroView: "split",
    activeServiceCategory: "All",
    activeStandardTab: "x12",
    standardsSearch: "",
    billingCycle: "monthly",
    activeKnowledgeFilter: "All",
    knowledgeSearch: "",
    activeArticle: null,
    selectedServices: new Set(["partner-onboarding", "mapping-translation"]),
    selectedDocs: new Set(["850", "856", "810"]),
    requests: loadRequests(),
    lastSubmitted: null
  };

  // Inline SVG icons (clean 1.8px stroke)
  const ICONS = {
    handshake: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 12l2-2 4 4m-9-6 2 2m-8 1 4-4 3 3m-4 7 4 4 7-7-4-4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M3 10l4-4 4 1 3-1 4 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    arrows: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M4 8h13m0 0-3.5-3.5M17 8l-3.5 3.5M20 16H7m0 0 3.5-3.5M7 16l3.5 3.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    layers: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 3 3 8l9 5 9-5-9-5Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    shield: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 3 4 7v5c0 5 3.5 8.5 8 9 4.5-.5 8-4 8-9V7l-8-4Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="m9 12 2 2 4-4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    lock: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><rect x="5" y="11" width="14" height="9" rx="2" stroke="currentColor" stroke-width="1.8"/><path d="M8 11V8a4 4 0 0 1 8 0v3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
    check: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><rect x="4" y="4" width="16" height="16" rx="3" stroke="currentColor" stroke-width="1.8"/><path d="m8.5 12 2.5 2.5 4.5-5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    refresh: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M20 11a8 8 0 1 0-2.3 5.7M20 11V6m0 5h-5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    wrench: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17l3 3 5.3-5.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-2.5 2-3Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>`,
    checkSm: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="m5 12 4.5 4.5L19 7" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    chevron: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="m6 9 6 6 6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function highlightEdi(raw) {
    return raw
      .split("\n")
      .map((line) => {
        if (!line.trim()) return "";
        const hasTerm = line.endsWith("~");
        const clean = hasTerm ? line.slice(0, -1) : line;
        const parts = clean.split("*");
        const seg = `<span class="edi-seg">${escapeHtml(parts[0])}</span>`;
        const rest = parts
          .slice(1)
          .map((p) => `<span class="edi-sep">*</span>${escapeHtml(p)}`)
          .join("");
        const term = hasTerm ? `<span class="edi-term">~</span>` : "";
        return seg + rest + term;
      })
      .join("\n");
  }

  function loadRequests() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  }

  function saveRequests() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.requests));
    } catch {
      // Ignore storage quota errors
    }
  }

  let toastTimer;
  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.hidden = true;
    }, 2900);
  }

  /* 1. Hydrate Brand Config */
  function getFullBrandName() {
    const c = DATA.config;
    return [c.brandName, c.brandSuffix].filter(Boolean).join(" ");
  }

  function hydrateConfig() {
    const c = DATA.config;
    const fullName = getFullBrandName();
    document.title = `${fullName} — ${c.tagline}`;

    const setIf = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };

    setIf("brandNameText", c.brandName);
    setIf("brandSuffixText", c.brandSuffix);
    setIf("footerBrandName", c.brandName);
    setIf("footerBrandSuffix", c.brandSuffix);
    setIf("footerTagline", c.tagline);
    setIf("footerHours", c.supportHours);
    setIf("footerLocation", c.location);
    setIf("footerPhone", c.phone);
    setIf("footerCopyright", `© ${c.copyrightYear} ${fullName}. All rights reserved.`);

    const mailHref = `mailto:${c.email}`;
    ["estEmailLink", "ctaEmailBtn", "footerEmail"].forEach((id) => {
      const node = document.getElementById(id);
      if (node) {
        node.href = mailHref;
        if (id !== "ctaEmailBtn") node.textContent = c.email;
      }
    });
    setIf("estPhoneText", c.phone);
  }

  /* 2. Metrics Strip */
  function renderMetrics() {
    document.getElementById("metricsStrip").innerHTML = DATA.metrics
      .map(
        (m) => `
      <div class="metric-item">
        <div class="metric-val">${escapeHtml(m.value)}</div>
        <div class="metric-label">${escapeHtml(m.label)}</div>
      </div>`
      )
      .join("");
  }

  /* 3. Interactive Hero EDI Preview */
  function renderHeroDemo() {
    const sample = DATA.heroSamples[state.activeHeroDoc];
    if (!sample) return;

    document.getElementById("demoStandardBadge").textContent = sample.standard;
    document.getElementById("demoDocName").textContent = sample.name;
    document.getElementById("demoProtocol").textContent = sample.protocol;
    document.getElementById("demoLatency").textContent = sample.latency;
    document.getElementById("demoDirection").textContent = sample.direction;
    document.getElementById("demoJsonCode").textContent = sample.businessJson;
    document.getElementById("demoEdiCode").innerHTML = highlightEdi(sample.ediRaw);
    document.getElementById("demoCodeGrid").setAttribute("data-view", state.activeHeroView);

    const addBtn = document.getElementById("demoAddDocBtn");
    const isAdded = state.selectedDocs.has(sample.code);
    addBtn.textContent = isAdded ? `✓ ${sample.code} Added to Request` : `+ Add ${sample.code} to My Request`;

    document.querySelectorAll(".demo-tab").forEach((btn) => {
      const active = btn.dataset.doc === state.activeHeroDoc;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    document.querySelectorAll(".pane-toggle").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === state.activeHeroView);
    });
  }

  /* 4. Services Filter & Grid */
  function renderServiceFilters() {
    const cats = ["All", ...new Set(DATA.services.map((s) => s.category))];
    const container = document.getElementById("serviceFilters");
    container.innerHTML = cats
      .map(
        (cat) =>
          `<button type="button" class="filter-btn ${state.activeServiceCategory === cat ? "active" : ""}" data-cat="${escapeHtml(cat)}">${escapeHtml(cat)}</button>`
      )
      .join("");
  }

  function renderServices() {
    const filtered =
      state.activeServiceCategory === "All"
        ? DATA.services
        : DATA.services.filter((s) => s.category === state.activeServiceCategory);

    const grid = document.getElementById("servicesGrid");
    grid.innerHTML = filtered
      .map((s) => {
        const selected = state.selectedServices.has(s.id);
        return `
        <article class="service-card ${selected ? "is-selected" : ""}">
          <div class="service-top">
            <span class="service-icon" aria-hidden="true">${ICONS[s.icon] || ICONS.arrows}</span>
            <span class="service-cat">${escapeHtml(s.category)}</span>
          </div>
          <h3>${escapeHtml(s.title)}</h3>
          <p class="service-summary">${escapeHtml(s.summary)}</p>
          <ul class="service-points">
            ${s.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
          </ul>
          <div class="service-meta">
            <span class="service-price">${escapeHtml(s.startingPrice)}</span>
            <span class="service-eta">${escapeHtml(s.turnaround)}</span>
          </div>
          <button type="button" class="service-select-btn" data-toggle-service="${escapeHtml(s.id)}">
            ${selected ? "✓ Added to Request" : "+ Select & Start"}
          </button>
        </article>`;
      })
      .join("");

    const summary = document.getElementById("selectedServicesSummary");
    const count = state.selectedServices.size;
    summary.hidden = count === 0;
    document.getElementById("selectedServicesCount").textContent = String(count);
  }

  /* 5. Standards & Transaction Library */
  function renderStandards() {
    const tabsWrap = document.getElementById("standardsTabs");
    tabsWrap.innerHTML = DATA.standardsTabs
      .map(
        (tab) =>
          `<button type="button" class="std-tab ${state.activeStandardTab === tab.id ? "active" : ""}" data-tab="${escapeHtml(tab.id)}">${escapeHtml(tab.label)}</button>`
      )
      .join("");

    const activeTab = DATA.standardsTabs.find((t) => t.id === state.activeStandardTab) || DATA.standardsTabs[0];
    document.getElementById("standardsDesc").textContent = activeTab.description;

    const query = state.standardsSearch.trim().toLowerCase();
    const items = activeTab.items.filter((item) => {
      if (!query) return true;
      return (
        item.code.toLowerCase().includes(query) ||
        item.name.toLowerCase().includes(query) ||
        item.group.toLowerCase().includes(query)
      );
    });

    const docsGrid = document.getElementById("docsGrid");
    if (items.length === 0) {
      docsGrid.innerHTML = `<div class="empty-state-box">No items matched "<strong>${escapeHtml(state.standardsSearch)}</strong>" in ${escapeHtml(activeTab.label)}. Try clearing your search or type it directly into the service request form.</div>`;
      return;
    }

    docsGrid.innerHTML = items
      .map((item) => {
        const picked = state.selectedDocs.has(item.code);
        return `
        <button type="button" class="doc-card ${picked ? "is-picked" : ""}" data-doc-code="${escapeHtml(item.code)}">
          <div class="doc-card-head">
            <span class="doc-code">${escapeHtml(item.code)}</span>
            <span class="doc-add-hint">${picked ? "✓ Added" : "+ Scope"}</span>
          </div>
          <span class="doc-name">${escapeHtml(item.name)}</span>
          <span class="doc-meta">${escapeHtml(item.group)} · ${escapeHtml(item.direction)}</span>
        </button>`;
      })
      .join("");
  }

  /* 6. How It Works */
  function renderSteps() {
    document.getElementById("stepsGrid").innerHTML = DATA.steps
      .map(
        (step) => `
      <div class="step-card">
        <div class="step-number-row">
          <span class="step-big-num">Step ${escapeHtml(step.number)}</span>
          <span class="step-duration">${escapeHtml(step.duration)}</span>
        </div>
        <h3>${escapeHtml(step.title)}</h3>
        <p>${escapeHtml(step.description)}</p>
      </div>`
      )
      .join("");
  }

  /* 7. Intake Form Chips & Live Estimate */
  function renderFormServiceChips() {
    document.getElementById("formServiceChips").innerHTML = DATA.services
      .map((s) => {
        const selected = state.selectedServices.has(s.id);
        return `<button type="button" class="service-chip ${selected ? "selected" : ""}" data-chip-service="${escapeHtml(s.id)}">${selected ? "✓ " : "+ "}${escapeHtml(s.title)}</button>`;
      })
      .join("");
  }

  function syncDocsInput() {
    const input = document.getElementById("docsInput");
    input.value = Array.from(state.selectedDocs).join(", ");
  }

  function updateEstimate() {
    const plan = document.getElementById("selectedPlanInput").value;
    const partners = document.getElementById("partnersInput").value;
    const volume = document.getElementById("volumeInput").value;
    const urgency = document.getElementById("urgencyInput").value;
    const standard = document.getElementById("standardInput").value;
    const rawDocs = document.getElementById("docsInput").value.trim();
    const docsList = rawDocs ? rawDocs.split(",").map((d) => d.trim()).filter(Boolean) : [];

    const serviceCount = state.selectedServices.size;
    let serviceWeight = 0;
    state.selectedServices.forEach((id) => {
      const s = DATA.services.find((item) => item.id === id);
      if (s) serviceWeight += s.baseMonthlyImpact;
    });

    const partnerMult = { "1": 1, "2-5": 1.25, "6-15": 1.75, "16+": 2.5 }[partners] || 1;
    const volAdd = { "Under 500": 0, "500-5,000": 150, "5,000-25,000": 450, "25,000+": 950 }[volume] || 0;
    const urgentAdd = urgency.startsWith("Urgent") ? 200 : 0;

    let labelText = "Estimated Monthly Range";
    let priceHtml = "";
    let planLabel = "Growth Managed";

    if (plan === "project") {
      labelText = "Estimated One-Time Scope";
      planLabel = "Starter / Project";
      const low = Math.max(300, Math.round((serviceWeight * 1.15 * partnerMult + urgentAdd) / 50) * 50);
      const high = Math.round((low * 1.45 + docsList.length * 60) / 50) * 50;
      priceHtml = `$${low.toLocaleString()} – $${high.toLocaleString()}<span>one-time</span>`;
    } else if (plan === "enterprise") {
      labelText = "Estimated Managed Retainer";
      planLabel = "Enterprise Dedicated";
      const low = Math.round((1490 + serviceWeight * 0.65 * (partnerMult - 0.3) + volAdd + urgentAdd) / 50) * 50;
      const high = Math.round((low * 1.35) / 50) * 50;
      priceHtml = `$${low.toLocaleString()} – $${high.toLocaleString()}<span>/mo</span>`;
    } else {
      labelText = "Estimated Monthly Range";
      planLabel = "Growth Managed";
      const low = Math.round((499 + Math.max(0, serviceWeight - 350) * 0.45 * partnerMult + volAdd * 0.6 + urgentAdd * 0.5) / 25) * 25;
      const high = Math.round((low * 1.32 + docsList.length * 25) / 25) * 25;
      priceHtml = `$${low.toLocaleString()} – $${high.toLocaleString()}<span>/mo</span>`;
    }

    const timeline = urgency.startsWith("Urgent")
      ? "24–72 hrs kickoff"
      : plan === "enterprise"
        ? "2–4 weeks rollout"
        : partners === "1"
          ? "3–7 business days"
          : "1–2 weeks";

    document.getElementById("estModeLabel").textContent = labelText;
    document.getElementById("estPrice").innerHTML = priceHtml;
    document.getElementById("estTimeline").textContent = timeline;
    document.getElementById("estServiceCount").textContent = `${serviceCount} selected`;
    document.getElementById("estPlanName").textContent = planLabel;
    document.getElementById("estPartners").textContent = partners === "1" ? "1 partner" : `${partners} partners`;
    document.getElementById("estDocsCount").textContent = `${docsList.length} ${docsList.length === 1 ? "code" : "codes"}`;
    document.getElementById("estStandard").textContent = standard;

    const tagsWrap = document.getElementById("estServicesTags");
    if (serviceCount === 0) {
      tagsWrap.innerHTML = `<span class="est-tag">No services picked yet</span>`;
    } else {
      tagsWrap.innerHTML = Array.from(state.selectedServices)
        .map((id) => {
          const s = DATA.services.find((item) => item.id === id);
          return s ? `<span class="est-tag">${escapeHtml(s.title)}</span>` : "";
        })
        .join("");
    }
  }

  /* 8. Pricing Plans */
  function renderPricing() {
    const grid = document.getElementById("pricingGrid");
    grid.innerHTML = DATA.plans
      .map((p) => {
        const price =
          p.customPriceLabel ||
          `$${(state.billingCycle === "annual" ? p.annualPrice : p.monthlyPrice).toLocaleString()}`;
        const suffix = p.customPriceLabel
          ? ""
          : `<span class="plan-price-unit">/mo</span>`;
        const billingNote =
          !p.customPriceLabel && state.billingCycle === "annual"
            ? `Billed annually · ${p.billingNote.replace(/^per month · /i, "").replace(/^starting \/ month · /i, "")}`
            : p.billingNote;
        return `
        <article class="plan-card ${p.featured ? "featured" : ""}">
          <div class="plan-head">
            <h3>${escapeHtml(p.name)}</h3>
            <span class="plan-badge">${escapeHtml(p.badge)}</span>
          </div>
          <p class="plan-desc">${escapeHtml(p.description)}</p>
          <div class="plan-price-wrap">
            <div class="plan-price">${price}${suffix}</div>
            <div class="plan-billing-note">${escapeHtml(billingNote)}</div>
          </div>
          <ul class="plan-features">
            ${p.features.map((f) => `<li>${ICONS.checkSm}<span>${escapeHtml(f)}</span></li>`).join("")}
          </ul>
          <button type="button" class="btn ${p.featured ? "btn-primary" : "btn-outline"} btn-full" data-select-plan="${escapeHtml(p.id)}">
            ${escapeHtml(p.cta)} →
          </button>
        </article>`;
      })
      .join("");
  }

  /* 9. Use Cases & FAQ */
  function renderUseCases() {
    document.getElementById("usecasesGrid").innerHTML = DATA.useCases
      .map(
        (u) => `
      <article class="usecase-card">
        <span class="usecase-sector">${escapeHtml(u.sector)}</span>
        <div>
          <div class="usecase-label">Challenge</div>
          <p>${escapeHtml(u.challenge)}</p>
        </div>
        <div class="usecase-outcome">
          <div class="usecase-label">Result</div>
          <p>${escapeHtml(u.outcome)}</p>
        </div>
      </article>`
      )
      .join("");
  }

  /* 9b. Knowledge Hub (EDI Blogs & Stories) */
  function renderKnowledgeFilters() {
    const types = ["All", ...new Set(DATA.articles.map((a) => a.type))];
    document.getElementById("knowledgeFilters").innerHTML = types
      .map(
        (type) =>
          `<button type="button" class="filter-btn ${state.activeKnowledgeFilter === type ? "active" : ""}" data-kb-filter="${escapeHtml(type)}">${escapeHtml(type)}</button>`
      )
      .join("");
  }

  function renderKnowledge() {
    const q = state.knowledgeSearch.trim().toLowerCase();
    const list = DATA.articles.filter((a) => {
      const catMatch = state.activeKnowledgeFilter === "All" || a.type === state.activeKnowledgeFilter;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.type.toLowerCase().includes(q) ||
        a.tags.some((t) => t.toLowerCase().includes(q))
      );
    });

    const grid = document.getElementById("knowledgeGrid");
    if (list.length === 0) {
      grid.innerHTML = `<div class="empty-state-box">No articles matched "<strong>${escapeHtml(state.knowledgeSearch)}</strong>". Try clearing your search or switching to All.</div>`;
      return;
    }

    grid.innerHTML = list
      .map(
        (a) => `
      <article class="kb-card" data-open-article="${escapeHtml(a.id)}" tabindex="0" role="button" aria-label="Read ${escapeHtml(a.title)}">
        <div class="kb-cover kb-cover-${escapeHtml(a.theme || "blue")}">
          <div class="kb-cover-top">
            <span class="kb-badge">${escapeHtml(a.type)}</span>
            <span class="kb-meta-text" style="color:rgba(255,255,255,0.85)">${escapeHtml(a.readTime)}</span>
          </div>
          <span class="kb-cover-code">${escapeHtml(a.tags.slice(0, 3).join(" · "))}</span>
        </div>
        <div class="kb-body">
          <span class="kb-meta-text">${escapeHtml(a.date)} · ${escapeHtml(a.author)}</span>
          <h3>${escapeHtml(a.title)}</h3>
          <p class="kb-excerpt">${escapeHtml(a.excerpt)}</p>
          <div class="kb-tags">
            ${a.tags.map((t) => `<span class="kb-tag">${escapeHtml(t)}</span>`).join("")}
          </div>
          <div class="kb-foot">
            <span class="kb-read-btn">${a.type === "Client Story" ? "Read Story →" : "Read Article →"}</span>
          </div>
        </div>
      </article>`
      )
      .join("");
  }

  function openArticleModal(articleId) {
    const article = DATA.articles.find((a) => a.id === articleId);
    if (!article) return;
    state.activeArticle = article;

    document.getElementById("articleModalType").textContent = article.type;
    document.getElementById("articleModalReadMeta").textContent = `${article.readTime} · ${article.date}`;
    document.getElementById("articleModalTitle").textContent = article.title;
    document.getElementById("articleModalAuthor").textContent = `By ${article.author}`;
    document.getElementById("articleModalTags").innerHTML = article.tags
      .map((t) => `<span class="kb-tag">${escapeHtml(t)}</span>`)
      .join("");

    document.getElementById("articleModalContent").innerHTML = article.body
      .map((block) => {
        if (block.type === "h") return `<h3>${escapeHtml(block.text)}</h3>`;
        if (block.type === "list") {
          return `<ul>${block.items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;
        }
        if (block.type === "tip") {
          return `<div class="article-tip"><strong>EDI Pro Tip:</strong>${escapeHtml(block.text)}</div>`;
        }
        return `<p>${escapeHtml(block.text)}</p>`;
      })
      .join("");

    document.getElementById("articleModalBackdrop").hidden = false;
    const modal = document.getElementById("articleModal");
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeArticleModal() {
    document.getElementById("articleModalBackdrop").hidden = true;
    const modal = document.getElementById("articleModal");
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function renderFaqs() {
    document.getElementById("faqList").innerHTML = DATA.faqs
      .map(
        (f, i) => `
      <div class="faq-item ${i === 0 ? "open" : ""}">
        <button type="button" class="faq-q" aria-expanded="${i === 0 ? "true" : "false"}" data-faq-index="${i}">
          <span>${escapeHtml(f.q)}</span>
          ${ICONS.chevron}
        </button>
        <div class="faq-a" ${i === 0 ? "" : "hidden"}>${escapeHtml(f.a)}</div>
      </div>`
      )
      .join("");
  }

  /* 10. Toggle Service / Doc Helpers */
  function toggleService(id, silent) {
    if (state.selectedServices.has(id)) {
      state.selectedServices.delete(id);
    } else {
      state.selectedServices.add(id);
      const svc = DATA.services.find((s) => s.id === id);
      if (svc && !silent) showToast(`Added "${svc.title}" to your service request`);
    }
    document.getElementById("errServices").hidden = true;
    renderServices();
    renderFormServiceChips();
    updateEstimate();
  }

  function toggleDoc(code) {
    if (state.selectedDocs.has(code)) {
      state.selectedDocs.delete(code);
      showToast(`Removed ${code} from scope`);
    } else {
      state.selectedDocs.add(code);
      showToast(`Added ${code} to your service request scope`);
    }
    syncDocsInput();
    renderStandards();
    renderHeroDemo();
    updateEstimate();
  }

  /* 11. Request Drawer & Download Helper */
  function formatRequestText(req) {
    return [
      `${getFullBrandName()} — Service Request Summary`,
      `================================================`,
      `Reference ID : ${req.id}`,
      `Submitted    : ${new Date(req.createdAt).toLocaleString()}`,
      `Status       : ${req.status}`,
      ``,
      `Contact`,
      `  Name       : ${req.fullName}`,
      `  Company    : ${req.company}`,
      `  Email      : ${req.email}`,
      `  Phone      : ${req.phone || "N/A"}`,
      ``,
      `Scope`,
      `  Plan       : ${req.planLabel}`,
      `  Services   : ${req.serviceNames.join(", ")}`,
      `  Standard   : ${req.standard}`,
      `  Transport  : ${req.protocol}`,
      `  Documents  : ${req.docs || "Not specified"}`,
      `  ERP / App  : ${req.erp || "Not specified"}`,
      `  Partners   : ${req.partners}`,
      `  Volume     : ${req.volume} docs/mo`,
      `  Timeline   : ${req.urgency}`,
      `  Est. Range : ${req.estimateText}`,
      ``,
      `Notes`,
      `  ${req.notes || "None"}`,
      ``
    ].join("\n");
  }

  function downloadRequestSummary(req) {
    const blob = new Blob([formatRequestText(req)], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${req.id}-edi-scope.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast(`Downloaded ${req.id}-edi-scope.txt`);
  }

  function updateRequestBadges() {
    const n = state.requests.length;
    const badge = document.getElementById("requestCountBadge");
    badge.textContent = String(n);
    badge.hidden = n === 0;
    document.getElementById("mobileRequestCount").textContent = String(n);
  }

  function renderDrawer() {
    const body = document.getElementById("requestsDrawerBody");
    if (state.requests.length === 0) {
      body.innerHTML = `
        <div class="drawer-empty">
          <p><strong>No EDI requests yet.</strong></p>
          <p style="margin-top:6px;">Select services and submit the intake form to generate your tracking reference and scope summary.</p>
        </div>`;
      return;
    }

    body.innerHTML = state.requests
      .map(
        (req) => `
      <div class="req-card">
        <div class="req-card-top">
          <span class="req-id">${escapeHtml(req.id)}</span>
          <span class="req-status">${escapeHtml(req.status)}</span>
        </div>
        <div class="req-company">${escapeHtml(req.company)}</div>
        <div class="req-sub">${escapeHtml(req.fullName)} · ${escapeHtml(req.estimateText)}</div>
        <div class="req-sub">${escapeHtml(new Date(req.createdAt).toLocaleString())}</div>
        <div class="req-tags">
          ${req.serviceNames.slice(0, 4).map((name) => `<span class="req-tag">${escapeHtml(name)}</span>`).join("")}
        </div>
        <div class="req-actions">
          <button type="button" data-dl-req="${escapeHtml(req.id)}">Download .txt</button>
          <button type="button" data-copy-req="${escapeHtml(req.id)}">Copy ID</button>
          <button type="button" class="btn-del" data-del-req="${escapeHtml(req.id)}">Remove</button>
        </div>
      </div>`
      )
      .join("");
  }

  function openDrawer() {
    renderDrawer();
    document.getElementById("drawerBackdrop").hidden = false;
    const drawer = document.getElementById("requestsDrawer");
    drawer.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
  }

  function closeDrawer() {
    document.getElementById("drawerBackdrop").hidden = true;
    const drawer = document.getElementById("requestsDrawer");
    drawer.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
  }

  /* 12. Submit Form Validation & Persistence */
  function handleFormSubmit(e) {
    e.preventDefault();

    const fullName = document.getElementById("fullNameInput").value.trim();
    const company = document.getElementById("companyInput").value.trim();
    const email = document.getElementById("emailInput").value.trim();
    const phone = document.getElementById("phoneInput").value.trim();
    const plan = document.getElementById("selectedPlanInput").value;
    const erp = document.getElementById("erpInput").value.trim();
    const standard = document.getElementById("standardInput").value;
    const protocol = document.getElementById("protocolInput").value;
    const docs = document.getElementById("docsInput").value.trim();
    const partners = document.getElementById("partnersInput").value;
    const volume = document.getElementById("volumeInput").value;
    const urgency = document.getElementById("urgencyInput").value;
    const notes = document.getElementById("notesInput").value.trim();

    let valid = true;
    if (state.selectedServices.size === 0) {
      document.getElementById("errServices").hidden = false;
      valid = false;
    } else {
      document.getElementById("errServices").hidden = true;
    }

    if (!fullName) {
      document.getElementById("errName").hidden = false;
      valid = false;
    } else {
      document.getElementById("errName").hidden = true;
    }

    if (!company) {
      document.getElementById("errCompany").hidden = false;
      valid = false;
    } else {
      document.getElementById("errCompany").hidden = true;
    }

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailOk) {
      document.getElementById("errEmail").hidden = false;
      valid = false;
    } else {
      document.getElementById("errEmail").hidden = true;
    }

    if (!valid) {
      showToast("Please complete the highlighted required fields.");
      return;
    }

    const refNum = Math.floor(1000 + Math.random() * 9000);
    const id = `EDI-${new Date().getFullYear()}-${refNum}`;
    const serviceNames = Array.from(state.selectedServices)
      .map((sid) => DATA.services.find((s) => s.id === sid)?.title)
      .filter(Boolean);

    const planNames = {
      project: "Starter / Project",
      growth: "Growth Managed EDI",
      enterprise: "Enterprise Dedicated"
    };

    const req = {
      id,
      createdAt: new Date().toISOString(),
      status: "Request Received",
      fullName,
      company,
      email,
      phone,
      plan,
      planLabel: planNames[plan] || plan,
      serviceNames,
      standard,
      protocol,
      docs,
      erp,
      partners,
      volume,
      urgency,
      notes,
      estimateText: document.getElementById("estPrice").textContent.replace(/\s+/g, " ").trim()
    };

    state.requests.unshift(req);
    state.lastSubmitted = req;
    saveRequests();
    updateRequestBadges();

    document.getElementById("successRefId").textContent = id;
    document.getElementById("successSummary").innerHTML = `
      <div class="sum-item"><span>Company</span><strong>${escapeHtml(company)}</strong></div>
      <div class="sum-item"><span>Plan</span><strong>${escapeHtml(req.planLabel)}</strong></div>
      <div class="sum-item"><span>Services</span><strong>${escapeHtml(serviceNames.join(", "))}</strong></div>
      <div class="sum-item"><span>Estimated Range</span><strong>${escapeHtml(req.estimateText)}</strong></div>
      <div class="sum-item"><span>Standard &amp; Docs</span><strong>${escapeHtml(standard)} (${escapeHtml(docs || "TBD")})</strong></div>
      <div class="sum-item"><span>Timeline</span><strong>${escapeHtml(urgency)}</strong></div>
    `;

    document.getElementById("intakeFormWrap").hidden = true;
    document.getElementById("intakeSuccess").hidden = false;
    showToast(`Request ${id} saved successfully`);
    document.getElementById("start-service").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  /* 13. Event Wiring */
  function bindEvents() {
    // Mobile menu
    const mobileBtn = document.getElementById("mobileMenuBtn");
    const mobileNav = document.getElementById("mobileNav");
    mobileBtn.addEventListener("click", () => {
      const open = mobileNav.hidden;
      mobileNav.hidden = !open;
      mobileBtn.setAttribute("aria-expanded", String(open));
    });
    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileNav.hidden = true;
        mobileBtn.setAttribute("aria-expanded", "false");
      });
    });

    // Hero demo tabs & toggles
    document.querySelectorAll(".demo-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeHeroDoc = btn.dataset.doc;
        renderHeroDemo();
      });
    });
    document.querySelectorAll(".pane-toggle").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeHeroView = btn.dataset.view;
        renderHeroDemo();
      });
    });
    document.getElementById("demoAddDocBtn").addEventListener("click", () => {
      toggleDoc(state.activeHeroDoc);
    });

    // Service filters & selection
    document.getElementById("serviceFilters").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-cat]");
      if (!btn) return;
      state.activeServiceCategory = btn.dataset.cat;
      renderServiceFilters();
      renderServices();
    });

    document.getElementById("servicesGrid").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-toggle-service]");
      if (!btn) return;
      toggleService(btn.dataset.toggleService);
    });

    // Form service chips
    document.getElementById("formServiceChips").addEventListener("click", (e) => {
      const chip = e.target.closest("[data-chip-service]");
      if (!chip) return;
      toggleService(chip.dataset.chipService, true);
    });

    // Standards tabs, search, doc click
    document.getElementById("standardsTabs").addEventListener("click", (e) => {
      const tab = e.target.closest("[data-tab]");
      if (!tab) return;
      state.activeStandardTab = tab.dataset.tab;
      renderStandards();
    });

    document.getElementById("standardsSearch").addEventListener("input", (e) => {
      state.standardsSearch = e.target.value;
      renderStandards();
    });

    document.getElementById("docsGrid").addEventListener("click", (e) => {
      const card = e.target.closest("[data-doc-code]");
      if (!card) return;
      toggleDoc(card.dataset.docCode);
    });

    // Live estimate inputs
    ["selectedPlanInput", "standardInput", "partnersInput", "volumeInput", "urgencyInput", "docsInput"].forEach((id) => {
      document.getElementById(id).addEventListener("input", updateEstimate);
      document.getElementById(id).addEventListener("change", updateEstimate);
    });

    // Pricing billing toggle & plan selection
    document.querySelectorAll(".toggle-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.billingCycle = btn.dataset.billing;
        document.querySelectorAll(".toggle-btn").forEach((b) => b.classList.toggle("active", b === btn));
        renderPricing();
      });
    });

    document.getElementById("pricingGrid").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-select-plan]");
      if (!btn) return;
      const planId = btn.dataset.selectPlan;
      document.getElementById("selectedPlanInput").value = planId;
      document.getElementById("intakeFormWrap").hidden = false;
      document.getElementById("intakeSuccess").hidden = true;
      updateEstimate();
      document.getElementById("start-service").scrollIntoView({ behavior: "smooth" });
      showToast(`Selected ${DATA.plans.find((p) => p.id === planId)?.name || "plan"}`);
    });

    // Knowledge Hub filters, search, and article reader modal
    document.getElementById("knowledgeFilters").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-kb-filter]");
      if (!btn) return;
      state.activeKnowledgeFilter = btn.dataset.kbFilter;
      renderKnowledgeFilters();
      renderKnowledge();
    });

    document.getElementById("knowledgeSearch").addEventListener("input", (e) => {
      state.knowledgeSearch = e.target.value;
      renderKnowledge();
    });

    document.getElementById("knowledgeGrid").addEventListener("click", (e) => {
      const card = e.target.closest("[data-open-article]");
      if (!card) return;
      openArticleModal(card.dataset.openArticle);
    });

    document.getElementById("knowledgeGrid").addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const card = e.target.closest("[data-open-article]");
      if (!card) return;
      e.preventDefault();
      openArticleModal(card.dataset.openArticle);
    });

    document.getElementById("closeArticleModalBtn").addEventListener("click", closeArticleModal);
    document.getElementById("articleModalBackdrop").addEventListener("click", closeArticleModal);

    document.getElementById("articleStartServiceBtn").addEventListener("click", () => {
      const article = state.activeArticle;
      closeArticleModal();
      if (article) {
        if (article.relatedService) state.selectedServices.add(article.relatedService);
        if (Array.isArray(article.relatedDocs)) {
          article.relatedDocs.forEach((doc) => state.selectedDocs.add(doc));
        }
        renderServices();
        renderFormServiceChips();
        renderStandards();
        renderHeroDemo();
        syncDocsInput();
        updateEstimate();
        showToast("Pre-selected related EDI service & docs in your request");
      }
      document.getElementById("intakeFormWrap").hidden = false;
      document.getElementById("intakeSuccess").hidden = true;
      document.getElementById("start-service").scrollIntoView({ behavior: "smooth" });
    });

    // FAQ accordion
    document.getElementById("faqList").addEventListener("click", (e) => {
      const btn = e.target.closest(".faq-q");
      if (!btn) return;
      const item = btn.closest(".faq-item");
      const answer = item.querySelector(".faq-a");
      const willOpen = !item.classList.contains("open");
      item.classList.toggle("open", willOpen);
      btn.setAttribute("aria-expanded", String(willOpen));
      answer.hidden = !willOpen;
    });

    // Intake form submit & success actions
    document.getElementById("ediRequestForm").addEventListener("submit", handleFormSubmit);

    document.getElementById("downloadSummaryBtn").addEventListener("click", () => {
      if (state.lastSubmitted) downloadRequestSummary(state.lastSubmitted);
    });

    document.getElementById("copyRefBtn").addEventListener("click", async () => {
      if (!state.lastSubmitted) return;
      try {
        await navigator.clipboard.writeText(state.lastSubmitted.id);
        showToast(`Copied ${state.lastSubmitted.id}`);
      } catch {
        showToast(`Reference ID: ${state.lastSubmitted.id}`);
      }
    });

    document.getElementById("viewAllRequestsBtn").addEventListener("click", openDrawer);

    document.getElementById("submitAnotherBtn").addEventListener("click", () => {
      document.getElementById("ediRequestForm").reset();
      syncDocsInput();
      document.getElementById("intakeSuccess").hidden = true;
      document.getElementById("intakeFormWrap").hidden = false;
      updateEstimate();
    });

    // Drawer open/close & card actions
    document.getElementById("openRequestsBtn").addEventListener("click", openDrawer);
    document.getElementById("mobileOpenRequestsBtn").addEventListener("click", () => {
      mobileNav.hidden = true;
      openDrawer();
    });
    document.getElementById("closeDrawerBtn").addEventListener("click", closeDrawer);
    document.getElementById("drawerBackdrop").addEventListener("click", closeDrawer);
    document.getElementById("drawerNewRequestBtn").addEventListener("click", () => {
      closeDrawer();
      document.getElementById("intakeFormWrap").hidden = false;
      document.getElementById("intakeSuccess").hidden = true;
    });

    document.getElementById("requestsDrawerBody").addEventListener("click", async (e) => {
      const dl = e.target.closest("[data-dl-req]");
      if (dl) {
        const req = state.requests.find((r) => r.id === dl.dataset.dlReq);
        if (req) downloadRequestSummary(req);
        return;
      }
      const cp = e.target.closest("[data-copy-req]");
      if (cp) {
        try {
          await navigator.clipboard.writeText(cp.dataset.copyReq);
          showToast(`Copied ${cp.dataset.copyReq}`);
        } catch {
          showToast(`Reference ID: ${cp.dataset.copyReq}`);
        }
        return;
      }
      const del = e.target.closest("[data-del-req]");
      if (del) {
        state.requests = state.requests.filter((r) => r.id !== del.dataset.delReq);
        saveRequests();
        updateRequestBadges();
        renderDrawer();
        showToast("Request removed");
      }
    });

    // Escape closes drawer or article modal
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeDrawer();
        closeArticleModal();
      }
    });
  }

  /* Init */
  hydrateConfig();
  renderMetrics();
  renderHeroDemo();
  renderServiceFilters();
  renderServices();
  renderStandards();
  renderSteps();
  renderFormServiceChips();
  syncDocsInput();
  updateEstimate();
  renderPricing();
  renderUseCases();
  renderKnowledgeFilters();
  renderKnowledge();
  renderFaqs();
  updateRequestBadges();
  bindEvents();
})();
