const STORAGE_KEY = "vela-state-v1";
const DEFAULT_IMAGE = "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=85";

const DEFAULT_STATE = {
  site: {
    name: "onlyfans",
    tagline: "Conheça criadores, veja os planos mensais e apoie quem você gosta."
  },
  theme: "light",
  gateway: {
    provider: "stripe",
    paymentUrl: "",
    noRefunds: true,
    autoCancel: false
  },
  profiles: [
    {
      id: "luna",
      name: "Luna",
      handle: "@luna.official",
      price: 29.9,
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=85",
      onlyfansUrl: "https://onlyfans.com/antoofficial",
      paymentUrl: "",
      bio: "Retratos, bastidores e um cantinho para conversar sem pressa.",
      tags: ["Retratos", "Bastidores"],
      featured: true,
      isNew: false,
      active: true
    },
    {
      id: "mia",
      name: "Mia",
      handle: "@mia.official",
      price: 39.9,
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=85",
      onlyfansUrl: "https://onlyfans.com/10719503/graysenquinnofficial",
      paymentUrl: "",
      bio: "Um perfil para compartilhar momentos, histórias e conteúdos exclusivos.",
      tags: ["Exclusivo", "Diário"],
      featured: true,
      isNew: false,
      active: true
    },
    {
      id: "sofia",
      name: "Sofia",
      handle: "@sofia.official",
      price: 24.9,
      image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=85",
      onlyfansUrl: "https://onlyfans.com/1090432023/sophiexgray",
      paymentUrl: "",
      bio: "Fotografia, música e pequenas surpresas todos os meses.",
      tags: ["Fotografia", "Música"],
      featured: false,
      isNew: true,
      active: true
    },
    {
      id: "samantha",
      name: "Samantha",
      handle: "@samantha.official",
      price: 34.9,
      image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=900&q=85",
      onlyfansUrl: "https://onlyfans.com/499078126/samantha_official",
      paymentUrl: "",
      bio: "Conteúdo autoral e um espaço para aproximar você de mim.",
      tags: ["Autoral", "Exclusivo"],
      featured: false,
      isNew: false,
      active: true
    },
    {
      id: "theo",
      name: "Theo",
      handle: "@theo.official",
      price: 19.9,
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=85",
      onlyfansUrl: "https://onlyfans.com/10188076/ellamaiofficial",
      paymentUrl: "",
      bio: "Momentos do dia a dia e conteúdos selecionados para assinantes.",
      tags: ["Dia a dia", "Exclusivo"],
      featured: false,
      isNew: true,
      active: true
    },
    {
      id: "alex",
      name: "Alex",
      handle: "@alex.official",
      price: 27.9,
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=85",
      onlyfansUrl: "https://onlyfans.com/100183593",
      paymentUrl: "",
      bio: "Um cantinho criativo para compartilhar o que inspira o dia.",
      tags: ["Criatividade", "Exclusivo"],
      featured: false,
      isNew: false,
      active: true
    }
  ],
  favorites: [],
  subscriptions: []
};

const iconPaths = {
  moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8Z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
  "arrow-right": '<path d="M5 12h14M13 6l6 6-6 6"/>',
  sliders: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
  heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/>',
  external: '<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  "check-circle": '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  edit: '<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
  trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v5M14 11v5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
  upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>',
  rotate: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  spark: '<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8Z"/><path d="m19 16 .7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7Z"/>',
  lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  "credit-card": '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>'
};

function icon(name, size = 18) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[name] || iconPaths.spark}</svg>`;
}

function hydrateIcons(root = document) {
  root.querySelectorAll("[data-icon]").forEach((element) => {
    element.innerHTML = icon(element.dataset.icon, Number(element.dataset.iconSize) || 18);
  });
}

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

function safeUrl(value, fallback = "") {
  if (!value) return fallback;
  try {
    const url = new URL(value);
    return ["http:", "https:"].includes(url.protocol) ? url.href : fallback;
  } catch {
    return fallback;
  }
}

function safeImage(value) {
  if (typeof value === "string" && value.startsWith("data:image/")) return value;
  return safeUrl(value, DEFAULT_IMAGE);
}

function normalizeProfile(profile = {}, index = 0) {
  const tags = Array.isArray(profile.tags)
    ? profile.tags.map(String)
    : String(profile.tags || "").split(",").map((tag) => tag.trim()).filter(Boolean);
  return {
    id: String(profile.id || `profile-${index + 1}-${Date.now()}`),
    name: String(profile.name || "Sem nome"),
    handle: String(profile.handle || ""),
    price: Number.isFinite(Number(profile.price)) ? Math.max(0, Number(profile.price)) : 0,
    image: safeImage(profile.image),
    onlyfansUrl: safeUrl(profile.onlyfansUrl, "https://onlyfans.com/"),
    paymentUrl: safeUrl(profile.paymentUrl, ""),
    bio: String(profile.bio || ""),
    tags,
    featured: Boolean(profile.featured),
    isNew: Boolean(profile.isNew),
    active: profile.active !== false
  };
}

function normalizeState(input) {
  const base = clone(DEFAULT_STATE);
  if (!input || typeof input !== "object") return base;
  const normalized = {
    ...base,
    ...input,
    site: { ...base.site, ...(input.site || {}) },
    gateway: { ...base.gateway, ...(input.gateway || {}) },
    profiles: Array.isArray(input.profiles) ? input.profiles.map(normalizeProfile) : base.profiles,
    favorites: Array.isArray(input.favorites) ? input.favorites.map(String) : [],
    subscriptions: Array.isArray(input.subscriptions) ? input.subscriptions : []
  };
  normalized.site.name = String(normalized.site.name || "onlyfans").trim();
  if (normalized.site.name === "vela") normalized.site.name = "onlyfans";
  normalized.site.tagline = String(normalized.site.tagline || base.site.tagline);
  normalized.theme = normalized.theme === "dark" ? "dark" : "light";
  normalized.gateway.provider = normalized.gateway.provider === "bitpay" ? "bitpay" : "stripe";
  normalized.gateway.paymentUrl = safeUrl(normalized.gateway.paymentUrl, "");
  normalized.gateway.noRefunds = Boolean(normalized.gateway.noRefunds);
  normalized.gateway.autoCancel = Boolean(normalized.gateway.autoCancel);
  return normalized;
}

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? normalizeState(JSON.parse(saved)) : clone(DEFAULT_STATE);
  } catch {
    return clone(DEFAULT_STATE);
  }
}

let state = loadState();
const ui = { query: "", filter: "all" };

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    showToast("Não foi possível salvar no navegador. Exporte um backup.", "info");
  }
}

function money(value) {
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(Number(value) || 0);
}

function activeProfiles() {
  return state.profiles.filter((profile) => profile.active);
}

function findProfile(id) {
  return state.profiles.find((profile) => profile.id === id);
}

function isSubscribed(id) {
  return state.subscriptions.some((subscription) => subscription.profileId === id);
}

function showToast(message, type = "success") {
  const root = document.getElementById("toast-root");
  if (!root) return;
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `<span>${icon(type === "info" ? "info" : "check-circle")}</span><span>${escapeHtml(message)}</span>`;
  root.appendChild(toast);
  window.setTimeout(() => toast.remove(), 3600);
}

function profileCard(profile) {
  const isFavorite = state.favorites.includes(profile.id);
  const badges = [
    '<span class="badge">18+</span>',
    profile.featured ? '<span class="badge featured">Destaque</span>' : "",
    profile.isNew ? '<span class="badge new">Novo</span>' : ""
  ].join("");
  return `
    <article class="profile-card" data-action="open-profile" data-id="${escapeHtml(profile.id)}" tabindex="0" role="button" aria-label="Abrir perfil de ${escapeHtml(profile.name)}">
      <div class="card-image-wrap">
        <img src="${escapeHtml(safeImage(profile.image))}" alt="${escapeHtml(profile.name)} — perfil de demonstração" loading="lazy" />
        <div class="card-badges">${badges}</div>
        <button class="favorite-button ${isFavorite ? "active" : ""}" type="button" data-action="toggle-favorite" data-id="${escapeHtml(profile.id)}" aria-label="${isFavorite ? "Remover" : "Adicionar"} ${escapeHtml(profile.name)} dos favoritos" title="Favoritar">${icon("heart", 15)}</button>
        <a class="card-onlyfans" href="${escapeHtml(safeUrl(profile.onlyfansUrl, "https://onlyfans.com/"))}" target="_blank" rel="noopener noreferrer" data-action="external-link" aria-label="Abrir OnlyFans real de ${escapeHtml(profile.name)}" title="Abrir OnlyFans real">${icon("external", 14)}</a>
      </div>
      <div class="card-content">
        <div class="card-title-row"><h3>${escapeHtml(profile.name)}</h3><span class="verified" title="Perfil verificado na demo">${icon("check-circle", 16)}</span></div>
        <p class="card-handle">${escapeHtml(profile.handle || "@perfil")}</p>
        <div class="card-bottom">
          <div class="card-price"><small>ASSINATURA MENSAL</small><strong>${money(profile.price)} <span>/ mês</span></strong></div>
          <button class="card-open" type="button" data-action="open-profile" data-id="${escapeHtml(profile.id)}">Ver perfil →</button>
        </div>
      </div>
    </article>`;
}

function renderProfiles() {
  const grid = document.getElementById("profile-grid");
  if (!grid) return;
  const query = ui.query.trim().toLocaleLowerCase("pt-BR");
  const profiles = activeProfiles().filter((profile) => {
    const matchesQuery = !query || [profile.name, profile.handle, ...profile.tags].join(" ").toLocaleLowerCase("pt-BR").includes(query);
    const matchesFilter = ui.filter === "all"
      || (ui.filter === "featured" && profile.featured)
      || (ui.filter === "new" && profile.isNew)
      || (ui.filter === "favorites" && state.favorites.includes(profile.id));
    return matchesQuery && matchesFilter;
  });
  grid.innerHTML = profiles.map(profileCard).join("");
  const empty = document.getElementById("empty-state");
  if (empty) empty.hidden = profiles.length > 0;
  const resultCount = document.getElementById("result-count");
  if (resultCount) resultCount.textContent = `${profiles.length} ${profiles.length === 1 ? "perfil" : "perfis"}`;
  document.querySelectorAll("[data-action='filter']").forEach((button) => {
    button.classList.toggle("active", button.dataset.filter === ui.filter);
  });
}

function renderAll() {
  document.documentElement.dataset.theme = state.theme;
  const brandName = document.getElementById("brand-name");
  const footerBrandName = document.getElementById("footer-brand-name");
  if (brandName) brandName.textContent = state.site.name;
  if (footerBrandName) footerBrandName.textContent = state.site.name;
  document.title = `${state.site.name} — Descobrir criadores`;
  const tagline = document.querySelector("[data-site-tagline]");
  if (tagline) tagline.textContent = state.site.tagline;
  const year = document.getElementById("footer-year");
  if (year) year.textContent = new Date().getFullYear();
  const subscriptionCount = document.getElementById("subscription-count");
  if (subscriptionCount) subscriptionCount.textContent = state.subscriptions.length;
  const themeButton = document.querySelector("[data-action='toggle-theme']");
  if (themeButton) themeButton.innerHTML = icon(state.theme === "dark" ? "sun" : "moon");
  renderProfiles();
}

function updateBodyLock() {
  document.body.classList.toggle("modal-open", Boolean(document.querySelector(".modal-overlay, .dev-overlay")));
}

function closeModal() {
  const root = document.getElementById("modal-root");
  if (root) root.innerHTML = "";
  updateBodyLock();
}

function closeDev() {
  const root = document.getElementById("dev-root");
  if (root) root.innerHTML = "";
  updateBodyLock();
}

function openModal(content, wide = false) {
  const root = document.getElementById("modal-root");
  if (!root) return;
  root.innerHTML = `<div class="modal-overlay" data-overlay="modal"><section class="modal ${wide ? "modal-wide" : ""}" role="dialog" aria-modal="true">${content}</section></div>`;
  updateBodyLock();
}

function modalHeader(title, subtitle = "") {
  return `<div class="modal-header"><div><h2>${escapeHtml(title)}</h2>${subtitle ? `<p>${escapeHtml(subtitle)}</p>` : ""}</div><button class="close-button" type="button" data-action="close-modal" aria-label="Fechar">${icon("x", 17)}</button></div>`;
}

function openProfile(id) {
  const profile = findProfile(id);
  if (!profile || !profile.active) return;
  const subscribed = isSubscribed(profile.id);
  const postLabels = ["Foto exclusiva", "Vídeo exclusivo", "Conteúdo exclusivo"];
  openModal(`
    ${modalHeader("Perfil do criador", "Visualização da demonstração")}
    <div class="modal-body profile-detail">
      <div class="profile-cover"><img src="${escapeHtml(safeImage(profile.image))}" alt="" /></div>
      <div class="profile-identity">
        <img class="profile-avatar" src="${escapeHtml(safeImage(profile.image))}" alt="Foto de ${escapeHtml(profile.name)}" />
        <div class="profile-identity-copy"><h2>${escapeHtml(profile.name)} <span class="verified">${icon("check-circle", 18)}</span></h2><p>${escapeHtml(profile.handle || "@perfil")}</p></div>
        <span class="badge">18+</span>
      </div>
      <p class="profile-detail-bio">${escapeHtml(profile.bio || "Perfil de demonstração editável no modo desenvolvedor.")}</p>
      <div class="tag-list">${profile.tags.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("")}</div>
      <div class="plan-box">
        <div class="plan-box-top"><div><small>PLANO MENSAL</small><strong>${money(profile.price)} <span>/ mês</span></strong></div><span class="badge">${subscribed ? "Assinado" : "Mensal"}</span></div>
        <button class="button button-primary button-full" type="button" data-action="start-plan" data-id="${escapeHtml(profile.id)}">${subscribed ? "Ver assinatura" : "Assinar este plano"} ${icon("arrow-right", 16)}</button>
        <p class="plan-note">${state.gateway.paymentUrl || profile.paymentUrl ? `Pagamento configurado via ${gatewayName()}.` : "Modo demonstração: nenhum cartão será cobrado."}</p>
      </div>
      <a class="external-profile-link" href="${escapeHtml(safeUrl(profile.onlyfansUrl, "https://onlyfans.com/"))}" target="_blank" rel="noopener noreferrer" data-action="external-link">Abrir perfil real no OnlyFans ${icon("external", 14)}</a>
      <section class="recent-posts">
        <div class="recent-posts-heading"><h3>Publicações recentes</h3><span>Conteúdo exclusivo</span></div>
        <div class="post-grid">${postLabels.map((label, index) => `<button class="post-card" type="button" data-action="locked-content" aria-label="${label} de ${escapeHtml(profile.name)}"><img src="${escapeHtml(safeImage(profile.image))}" alt="" style="object-position:${index === 1 ? "center 25%" : index === 2 ? "center 75%" : "center"}" loading="lazy" /><span class="post-lock">${icon("lock", 19)}${label}</span></button>`).join("")}</div>
      </section>
    </div>`, true);
}

function gatewayName() {
  return state.gateway.provider === "bitpay" ? "BitPay" : "Stripe";
}

function checkoutSummary(profile) {
  return `<div class="checkout-summary"><img src="${escapeHtml(safeImage(profile.image))}" alt="" /><div><strong>${escapeHtml(profile.name)}</strong><span>Assinatura mensal</span></div><span class="checkout-price">${money(profile.price)}</span></div>`;
}

function openCheckout(id) {
  const profile = findProfile(id);
  if (!profile || !profile.active) return;
  const paymentUrl = safeUrl(profile.paymentUrl || state.gateway.paymentUrl, "");
  if (paymentUrl) {
    openModal(`
      ${modalHeader("Finalizar assinatura", "Você será redirecionado para o checkout seguro.")}
      <div class="modal-body">
        ${checkoutSummary(profile)}
        <div class="demo-notice">${icon("lock")}<span><strong>Gateway configurado:</strong> ${gatewayName()}. O pagamento é processado externamente e não há cartão nesta página.</span></div>
        <a class="button button-primary button-full" href="${escapeHtml(paymentUrl)}" target="_blank" rel="noopener noreferrer" data-action="external-link">Continuar para ${gatewayName()} ${icon("external", 16)}</a>
        <p class="plan-note">Ao continuar, você será redirecionado para uma página externa. Configure o link de assinatura mensal no painel do gateway.</p>
      </div>`);
    return;
  }
  openModal(`
    ${modalHeader("Assinar mensalmente", "Experimente o checkout sem fazer uma cobrança real.")}
    <div class="modal-body">
      ${checkoutSummary(profile)}
      <div class="demo-notice">${icon("info")}<span><strong>Modo demonstração.</strong> Configure um link de pagamento no modo desenvolvedor para usar o checkout real.</span></div>
      <form id="demo-checkout-form" data-id="${escapeHtml(profile.id)}">
        <div class="form-grid">
          <div class="field field-full"><label for="checkout-name">Seu nome</label><input id="checkout-name" name="name" required placeholder="Como podemos chamar você?" /></div>
          <div class="field field-full"><label for="checkout-email">E-mail</label><input id="checkout-email" name="email" type="email" required placeholder="voce@exemplo.com" /></div>
        </div>
        <button class="button button-primary button-full" type="submit">Simular assinatura de ${money(profile.price)} ${icon("arrow-right", 16)}</button>
        <p class="plan-note">Nenhum dado de cartão é solicitado e nenhuma cobrança é realizada.</p>
      </form>
    </div>`);
}

function openSubscriptions() {
  const subscriptions = state.subscriptions;
  const content = subscriptions.length ? `
    <div class="modal-body">
      <div class="editor-list">${subscriptions.map((subscription) => `
        <div class="editor-row">
          <span class="feature-icon">${icon("credit-card", 18)}</span>
          <div class="editor-row-info"><strong>${escapeHtml(subscription.customerName || subscription.profileName || "Plano")}</strong><span>${escapeHtml(subscription.profileName || "Plano")} • ${escapeHtml(new Date(subscription.date).toLocaleDateString("pt-BR"))} • ${money(subscription.price)}/mês • Simulação</span></div>
          <button class="mini-button danger" type="button" data-action="cancel-subscription" data-id="${escapeHtml(subscription.id)}" title="Cancelar simulação">${icon("x", 15)}</button>
        </div>`).join("")}</div>
      <p class="dev-footnote">Estes registros são simulações locais. Pagamentos reais ficam no painel do gateway configurado.</p>
    </div>` : `
    <div class="modal-body"><div class="empty-state"><span>${icon("credit-card", 22)}</span><h3>Você ainda não tem planos</h3><p>Escolha um perfil e experimente o checkout de demonstração.</p><button class="button button-primary button-small" type="button" data-action="explore">Explorar perfis</button></div></div>`;
  openModal(`${modalHeader("Meus planos", "Acompanhe as simulações feitas neste navegador.")}${content}`);
}

function devPanelHtml() {
  const providerOptions = [
    { value: "stripe", label: "Stripe — global e com assinaturas" },
    { value: "bitpay", label: "BitPay — pagamentos em cripto" }
  ].map((option) => `<option value="${option.value}" ${state.gateway.provider === option.value ? "selected" : ""}>${option.label}</option>`).join("");
  return `
    <div class="dev-overlay" data-overlay="dev">
      <aside class="dev-panel" role="dialog" aria-modal="true" aria-label="Modo desenvolvedor">
        <div class="dev-header"><div><h2>Modo desenvolvedor</h2><p>Edite a vitrine e configure os pagamentos.</p></div><button class="close-button" type="button" data-action="close-dev" aria-label="Fechar">${icon("x", 17)}</button></div>
        <div class="dev-content">
          <section class="dev-section">
            <div class="dev-section-heading"><h3>Identidade e gateway</h3><span>Configuração global</span></div>
            <form class="settings-form" id="site-settings-form">
              <div class="field"><label for="site-name">Nome da vitrine</label><input id="site-name" name="siteName" required maxlength="30" value="${escapeHtml(state.site.name)}" /></div>
              <div class="field"><label for="site-tagline">Texto de apresentação</label><textarea id="site-tagline" name="tagline" rows="2">${escapeHtml(state.site.tagline)}</textarea></div>
              <div class="field"><label for="gateway-provider">Gateway</label><select id="gateway-provider" name="provider">${providerOptions}</select></div>
              <div class="field"><label for="gateway-url">Link global de pagamento</label><input id="gateway-url" name="paymentUrl" type="url" placeholder="https://buy.stripe.com/..." value="${escapeHtml(state.gateway.paymentUrl)}" /><span class="field-hint">Link de assinatura mensal criado no painel do gateway. Pode ser substituído por perfil.</span></div>
              <label class="checkbox-row"><input type="checkbox" name="noRefunds" ${state.gateway.noRefunds ? "checked" : ""} /> Preferência: sem reembolso automático</label>
              <label class="checkbox-row" style="margin-top:9px"><input type="checkbox" name="autoCancel" ${state.gateway.autoCancel ? "checked" : ""} /> Permitir cancelamento automático</label>
              <div class="form-actions"><button class="button button-primary button-small" type="submit">Salvar configuração</button></div>
            </form>
            <p class="gateway-note" style="margin-top:12px"><strong>Recomendação:</strong> Stripe é global e permite Payment Links para assinaturas. BitPay reduz chargebacks de cartão, mas não elimina reembolsos e exige backend para cobrança recorrente.</p>
          </section>
          <section class="dev-section">
            <div class="dev-section-heading"><h3>Perfis</h3><button class="button button-secondary button-small" type="button" data-action="add-profile">${icon("plus", 14)} Adicionar</button></div>
            <div class="editor-list">${state.profiles.map((profile) => `
              <div class="editor-row">
                <img src="${escapeHtml(safeImage(profile.image))}" alt="" />
                <div class="editor-row-info"><strong>${escapeHtml(profile.name)}</strong><span><i class="status-dot ${profile.active ? "" : "inactive"}"></i>${profile.active ? "Ativo" : "Pausado"} • ${money(profile.price)}/mês</span></div>
                <div class="editor-row-actions">
                  <button class="mini-button" type="button" data-action="edit-profile" data-id="${escapeHtml(profile.id)}" title="Editar perfil">${icon("edit", 14)}</button>
                  <button class="mini-button" type="button" data-action="toggle-profile" data-id="${escapeHtml(profile.id)}" title="${profile.active ? "Pausar" : "Ativar"} perfil">${icon(profile.active ? "x" : "check", 14)}</button>
                  <button class="mini-button danger" type="button" data-action="delete-profile" data-id="${escapeHtml(profile.id)}" title="Excluir perfil">${icon("trash", 14)}</button>
                </div>
              </div>`).join("") || '<p class="dev-footnote">Nenhum perfil cadastrado. Clique em Adicionar para começar.</p>'}</div>
          </section>
          <section class="dev-section">
            <div class="dev-section-heading"><h3>Backup e dados</h3><span>Local</span></div>
            <div class="backup-actions">
              <button class="button button-secondary button-small" type="button" data-action="export-data">${icon("download", 14)} Exportar</button>
              <button class="button button-secondary button-small" type="button" data-action="import-data">${icon("upload", 14)} Importar</button>
              <button class="button button-danger button-small" type="button" data-action="reset-data">${icon("rotate", 14)} Restaurar demo</button>
            </div>
            <input id="import-file" type="file" accept=".json,application/json" hidden />
            <p class="dev-footnote">As alterações são salvas no localStorage deste navegador. Exporte um JSON para guardar uma cópia ou levar os dados para outro dispositivo.</p>
          </section>
        </div>
      </aside>
    </div>`;
}

function renderDev() {
  const root = document.getElementById("dev-root");
  if (root) root.innerHTML = devPanelHtml();
  updateBodyLock();
}

function openDev() {
  renderDev();
}

function openProfileEditor(id = "") {
  const existing = id ? findProfile(id) : null;
  const profile = existing || {
    id: "", name: "", handle: "", price: 19.9, image: DEFAULT_IMAGE,
    onlyfansUrl: "https://onlyfans.com/", paymentUrl: "", bio: "", tags: [],
    featured: false, isNew: true, active: true
  };
  openModal(`
    ${modalHeader(existing ? "Editar perfil" : "Adicionar perfil", "Preencha os dados que aparecerão na vitrine.")}
    <div class="modal-body">
      <form id="profile-editor-form" data-id="${escapeHtml(existing ? existing.id : "")}">
        <div class="image-upload"><img id="profile-image-preview" src="${escapeHtml(safeImage(profile.image))}" alt="Prévia da foto" /><input id="profile-image-file" type="file" accept="image/*" aria-label="Enviar foto do perfil" /></div>
        <div class="form-grid">
          <div class="field"><label for="profile-name">Nome</label><input id="profile-name" name="name" required maxlength="60" value="${escapeHtml(profile.name)}" placeholder="Nome do perfil" /></div>
          <div class="field"><label for="profile-handle">Usuário</label><input id="profile-handle" name="handle" maxlength="60" value="${escapeHtml(profile.handle)}" placeholder="@perfil" /></div>
          <div class="field"><label for="profile-price">Preço mensal (R$)</label><input id="profile-price" name="price" type="number" min="0" step="0.01" required value="${escapeHtml(profile.price)}" /></div>
          <div class="field"><label for="profile-image-url">URL da foto</label><input id="profile-image-url" name="image" type="text" value="${escapeHtml(profile.image)}" placeholder="https://... ou envie uma imagem" /></div>
          <div class="field field-full"><label for="profile-onlyfans">Link real do OnlyFans</label><input id="profile-onlyfans" name="onlyfansUrl" type="url" value="${escapeHtml(profile.onlyfansUrl)}" placeholder="https://onlyfans.com/..." /></div>
          <div class="field field-full"><label for="profile-payment">Link de pagamento mensal (opcional)</label><input id="profile-payment" name="paymentUrl" type="url" value="${escapeHtml(profile.paymentUrl)}" placeholder="Deixe vazio para usar o link global" /><span class="field-hint">Se preenchido, substituí o link global para este perfil.</span></div>
          <div class="field field-full"><label for="profile-bio">Bio</label><textarea id="profile-bio" name="bio" maxlength="300" placeholder="Conte um pouco sobre o perfil">${escapeHtml(profile.bio)}</textarea></div>
          <div class="field field-full"><label for="profile-tags">Interesses (separados por vírgula)</label><input id="profile-tags" name="tags" value="${escapeHtml(profile.tags.join(", "))}" placeholder="Retratos, Bastidores" /></div>
        </div>
        <label class="checkbox-row"><input type="checkbox" name="active" ${profile.active ? "checked" : ""} /> Perfil ativo na vitrine</label>
        <label class="checkbox-row" style="margin-top:9px"><input type="checkbox" name="featured" ${profile.featured ? "checked" : ""} /> Destaque</label>
        <label class="checkbox-row" style="margin-top:9px"><input type="checkbox" name="isNew" ${profile.isNew ? "checked" : ""} /> Marcar como novo</label>
        <div class="form-actions"><button class="button button-secondary" type="button" data-action="close-modal">Cancelar</button><button class="button button-primary" type="submit">Salvar perfil</button></div>
      </form>
    </div>`, true);
}

function saveProfileEditor(form) {
  const data = new FormData(form);
  const id = form.dataset.id;
  const existing = id ? findProfile(id) : null;
  const profile = normalizeProfile({
    ...(existing || {}),
    id: existing ? existing.id : `profile-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    name: String(data.get("name") || "").trim(),
    handle: String(data.get("handle") || "").trim(),
    price: Number(data.get("price")),
    image: String(data.get("image") || ""),
    onlyfansUrl: String(data.get("onlyfansUrl") || ""),
    paymentUrl: String(data.get("paymentUrl") || ""),
    bio: String(data.get("bio") || "").trim(),
    tags: String(data.get("tags") || ""),
    active: form.elements.active.checked,
    featured: form.elements.featured.checked,
    isNew: form.elements.isNew.checked
  });
  if (!profile.name) {
    showToast("Informe um nome para o perfil.", "info");
    return;
  }
  if (existing) {
    state.profiles = state.profiles.map((item) => item.id === existing.id ? profile : item);
  } else {
    state.profiles.push(profile);
  }
  state.favorites = state.favorites.filter((favoriteId) => state.profiles.some((item) => item.id === favoriteId));
  saveState();
  closeModal();
  renderAll();
  if (document.querySelector(".dev-overlay")) renderDev();
  showToast(existing ? "Perfil atualizado." : "Novo perfil adicionado.");
}

function saveSiteSettings(form) {
  const data = new FormData(form);
  state.site.name = String(data.get("siteName") || "").trim() || "onlyfans";
  state.site.tagline = String(data.get("tagline") || "").trim() || DEFAULT_STATE.site.tagline;
  state.gateway.provider = data.get("provider") === "bitpay" ? "bitpay" : "stripe";
  state.gateway.paymentUrl = safeUrl(String(data.get("paymentUrl") || ""), "");
  state.gateway.noRefunds = form.elements.noRefunds.checked;
  state.gateway.autoCancel = form.elements.autoCancel.checked;
  saveState();
  renderAll();
  renderDev();
  showToast("Configuração salva.");
}

function toggleFavorite(id) {
  state.favorites = state.favorites.includes(id)
    ? state.favorites.filter((favoriteId) => favoriteId !== id)
    : [...state.favorites, id];
  saveState();
  renderProfiles();
}

function toggleProfile(id) {
  const profile = findProfile(id);
  if (!profile) return;
  profile.active = !profile.active;
  saveState();
  renderAll();
  renderDev();
  showToast(profile.active ? "Perfil ativado." : "Perfil pausado.", "info");
}

function deleteProfile(id) {
  const profile = findProfile(id);
  if (!profile || !window.confirm(`Excluir o perfil ${profile.name}?`)) return;
  state.profiles = state.profiles.filter((item) => item.id !== id);
  state.favorites = state.favorites.filter((favoriteId) => favoriteId !== id);
  state.subscriptions = state.subscriptions.filter((subscription) => subscription.profileId !== id);
  saveState();
  renderAll();
  renderDev();
  showToast("Perfil excluído.", "info");
}

function exportData() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `onlyfans-backup-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  showToast("Backup exportado.");
}

async function importData(file) {
  if (!file) return;
  try {
    const parsed = JSON.parse(await file.text());
    state = normalizeState(parsed);
    saveState();
    closeModal();
    renderAll();
    renderDev();
    showToast("Backup importado com sucesso.");
  } catch {
    showToast("Não foi possível importar este arquivo JSON.", "info");
  }
}

function resetData() {
  if (!window.confirm("Restaurar os dados de demonstração? As alterações atuais serão substituídas.")) return;
  state = clone(DEFAULT_STATE);
  saveState();
  closeModal();
  renderAll();
  renderDev();
  showToast("Dados de demonstração restaurados.", "info");
}

function handleDemoCheckout(form) {
  const profile = findProfile(form.dataset.id);
  if (!profile) return;
  const data = new FormData(form);
  const subscription = {
    id: `sub-${Date.now()}`,
    profileId: profile.id,
    profileName: profile.name,
    price: profile.price,
    date: new Date().toISOString(),
    customerName: String(data.get("name") || ""),
    status: "demo"
  };
  state.subscriptions.push(subscription);
  saveState();
  renderAll();
  openModal(`
    ${modalHeader("Assinatura simulada")}
    <div class="modal-body"><div class="success-state"><span class="success-icon">${icon("check", 28)}</span><h3>Tudo certo, ${escapeHtml(subscription.customerName)}!</h3><p>Sua simulação do plano de <strong>${escapeHtml(profile.name)}</strong> foi registrada neste navegador. Nenhuma cobrança real foi feita.</p><button class="button button-primary" type="button" data-action="open-subscriptions">Ver meus planos</button></div></div>`);
  showToast("Assinatura de demonstração registrada.");
}

function cancelSubscription(id) {
  state.subscriptions = state.subscriptions.filter((subscription) => subscription.id !== id);
  saveState();
  renderAll();
  openSubscriptions();
  showToast("Simulação cancelada.", "info");
}

function scrollToSection(id) {
  closeModal();
  closeDev();
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

document.addEventListener("click", (event) => {
  const target = event.target instanceof Element ? event.target : event.target.parentElement;
  if (!target) return;
  const overlay = target.closest("[data-overlay]");
  if (overlay && event.target === overlay) {
    if (overlay.dataset.overlay === "modal") closeModal();
    if (overlay.dataset.overlay === "dev") closeDev();
    return;
  }
  const actionElement = target.closest("[data-action]");
  if (!actionElement) return;
  const action = actionElement.dataset.action;
  const id = actionElement.dataset.id;
  if (action === "external-link") return;
  if (["home", "explore", "how-it-works", "open-creators"].includes(action)) event.preventDefault();
  switch (action) {
    case "home":
      closeModal(); closeDev(); window.scrollTo({ top: 0, behavior: "smooth" }); break;
    case "explore":
    case "open-creators": scrollToSection("discover"); break;
    case "how-it-works": scrollToSection("how-it-works"); break;
    case "toggle-theme":
      state.theme = state.theme === "dark" ? "light" : "dark";
      saveState(); renderAll(); break;
    case "open-dev": openDev(); break;
    case "close-dev": closeDev(); break;
    case "close-modal": closeModal(); break;
    case "open-subscriptions": openSubscriptions(); break;
    case "filter": ui.filter = actionElement.dataset.filter; renderProfiles(); break;
    case "clear-filters":
      ui.query = ""; ui.filter = "all";
      const searchInput = document.getElementById("profile-search");
      if (searchInput) searchInput.value = "";
      renderProfiles(); break;
    case "open-profile": openProfile(id); break;
    case "toggle-favorite": toggleFavorite(id); break;
    case "start-plan": openCheckout(id); break;
    case "locked-content": showToast("Assine o plano para desbloquear este conteúdo na demonstração.", "info"); break;
    case "add-profile": openProfileEditor(); break;
    case "edit-profile": openProfileEditor(id); break;
    case "toggle-profile": toggleProfile(id); break;
    case "delete-profile": deleteProfile(id); break;
    case "export-data": exportData(); break;
    case "import-data": document.getElementById("import-file")?.click(); break;
    case "reset-data": resetData(); break;
    case "cancel-subscription": cancelSubscription(id); break;
    default: break;
  }
});

document.addEventListener("submit", (event) => {
  const form = event.target;
  if (form.id === "demo-checkout-form") {
    event.preventDefault();
    handleDemoCheckout(form);
  } else if (form.id === "profile-editor-form") {
    event.preventDefault();
    saveProfileEditor(form);
  } else if (form.id === "site-settings-form") {
    event.preventDefault();
    saveSiteSettings(form);
  }
});

document.addEventListener("input", (event) => {
  if (event.target.id === "profile-search") {
    ui.query = event.target.value;
    renderProfiles();
  }
});

document.addEventListener("change", (event) => {
  if (event.target.id === "import-file") {
    importData(event.target.files[0]);
    event.target.value = "";
  }
  if (event.target.id === "profile-image-file") {
    const file = event.target.files[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      showToast("Escolha uma imagem de até 2 MB.", "info");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const input = document.getElementById("profile-image-url");
      const preview = document.getElementById("profile-image-preview");
      if (input) input.value = reader.result;
      if (preview) preview.src = reader.result;
    };
    reader.readAsDataURL(file);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && event.target.classList?.contains("profile-card")) {
    event.preventDefault();
    openProfile(event.target.dataset.id);
    return;
  }
  if (event.key !== "Escape") return;
  if (document.querySelector(".modal-overlay")) closeModal();
  else if (document.querySelector(".dev-overlay")) closeDev();
});

hydrateIcons();
renderAll();
