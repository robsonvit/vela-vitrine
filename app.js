const STORAGE_KEY = "vela-state-v2";
const LEGACY_STORAGE_KEY = "vela-state-v1";
const COOKIE_KEY = "vela-cookies";
const OWNER_ID = "owner";
const DEFAULT_IMAGE = "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=85";
const DEFAULT_COVER = "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85";

// Snapshot pública: imagens e links apontam para os perfis reais do OnlyFans.
const REAL_PROFILES = [
  {
    id: "antoofficial", name: "An To Official", handle: "@antoofficial", price: 5, currency: "USD",
    image: "https://thumbs.onlyfans.com/public/files/thumbs/c144/s/sq/sq5/sq5juv7xcxsjbxelc8x9zbtie2velfil1634847223/avatar.jpg",
    cover: "https://thumbs.onlyfans.com/public/files/thumbs/w760/c/cy/cyf/cyfbqhz48eh5vkith0b1n48inzh3g2c21634846898/header.jpg",
    onlyfansUrl: "https://onlyfans.com/antoofficial", bio: "Vieni a scoprire la mia musica!", tags: ["Música", "Exclusivo"]
  },
  {
    id: "sophiexgray", name: "Official Sophie Gray", handle: "@sophiexgray", price: 25, currency: "USD",
    image: "https://thumbs.onlyfans.com/public/files/thumbs/c144/i/ii/ii1/ii1uy074pf45qifvtwhr9pavzxs4y9uz1672755411/2619718/avatar.jpg",
    cover: "https://thumbs.onlyfans.com/public/files/thumbs/w760/3/38/38q/38qogtooseqapeuo7ywvo0eybkposroe1592753405/header.jpg",
    onlyfansUrl: "https://onlyfans.com/sophiexgray", bio: "Hottie Thottie MILF, hate clothes, love fun and pleasure!", tags: ["Fotografia", "Exclusivo"]
  },
  {
    id: "samantha_official", name: "Samantha_official", handle: "@samantha_official", price: 10, currency: "USD",
    image: "https://thumbs.onlyfans.com/public/files/thumbs/c144/v/vq/vqt/vqtx3cmzswmniltr4wy0mmezsluaperj1748092725/139533981/avatar.jpg",
    cover: "https://thumbs.onlyfans.com/public/files/thumbs/w760/o/oi/oib/oibvpacznjqlkmhcq1untscmvcbrvkfc1744196421/139533981/header_image.jpg",
    onlyfansUrl: "https://onlyfans.com/samantha_official", bio: "Content, sexting, custom videos and squirt/toys!", tags: ["Vídeos", "Exclusivo"]
  },
  {
    id: "lexon_gay", name: "Lexon", handle: "@lexon_gay", price: 4.99, currency: "USD",
    image: "https://thumbs.onlyfans.com/public/files/thumbs/c144/n/ne/nev/nevlj3fkgsqa7hhztkcxhfkccmekbmam1646475533/100183593/avatar.jpg",
    cover: "https://thumbs.onlyfans.com/public/files/thumbs/w760/z/z4/z4c/z4ctxjfzc1u3qvkeujhgmwdpkn8rbzt91646475533/100183593/header.jpg",
    onlyfansUrl: "https://onlyfans.com/lexon_gay", bio: "I'm a Gᴇʀᴍᴀɴ ʙᴏʏ | 24", tags: ["Bastidores", "Exclusivo"]
  },
  {
    id: "hitomi_official", name: "❤︎official_Hitomi❤", handle: "@hitomi_official", price: 8.99, currency: "USD",
    image: "https://thumbs.onlyfans.com/public/files/thumbs/c144/l/lb/lbh/lbhlstsvkgbhwtolzn90iw0hj92cplew1516799404/05B68787-2067-4B91-A14A-AD89AA94BAA0.jpeg",
    cover: "https://thumbs.onlyfans.com/public/files/thumbs/w760/5/5u/5un/5unqgxh1teq3ltervehwwaj2mvdtuw021618939357/header.jpg",
    onlyfansUrl: "https://onlyfans.com/hitomi_official", bio: "I'm the REAL Hitomi Tanaka♡ JAPAN/TOKYO", tags: ["Japão", "Exclusivo"]
  }
];

function makeDefaultState() {
  return {
    site: { name: "onlyfans", tagline: "Conheça criadores, veja os planos mensais e apoie quem você gosta." },
    theme: "light",
    gateway: { provider: "stripe", paymentUrl: "", noRefunds: true, autoCancel: false },
    owner: {
      id: OWNER_ID, kind: "owner", readOnly: false, active: true,
      name: "Seu perfil", handle: "@seuperfil", price: 29.9, currency: "BRL",
      image: DEFAULT_IMAGE, cover: DEFAULT_COVER, onlyfansUrl: "https://onlyfans.com/",
      bio: "Bem-vindo ao meu espaço exclusivo. Edite este perfil no modo desenvolvedor.", tags: ["Exclusivo", "Bastidores"]
    },
    profiles: REAL_PROFILES.map((profile) => ({ ...profile, tags: [...profile.tags], kind: "onlyfans", readOnly: true, active: true })),
    favorites: [], subscriptions: []
  };
}

const DEFAULT_STATE = makeDefaultState();

const iconPaths = {
  moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8Z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
  "arrow-right": '<path d="M5 12h14M13 6l6 6-6 6"/>',
  "arrow-left": '<path d="M19 12H5M11 18l-6-6 6-6"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
  heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/>',
  external: '<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  "check-circle": '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  edit: '<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
  upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>',
  rotate: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  spark: '<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8Z"/><path d="m19 16 .7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7Z"/>',
  lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  "credit-card": '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  home: '<path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10M9 20v-6h6v6"/>',
  share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 10.5 6.8-4M8.6 13.5l6.8 4"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
  message: '<path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4Z"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/>',
  grid: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  more: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>'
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
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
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

function safeImage(value, fallback = DEFAULT_IMAGE) {
  if (typeof value === "string" && value.startsWith("data:image/")) return value;
  return safeUrl(value, fallback);
}

function safeCover(value, image) {
  return safeUrl(value, safeImage(image));
}

function priceValue(value, fallback = 0) {
  const number = Number(value);
  return Number.isFinite(number) ? Math.max(0, number) : fallback;
}

function normalizeTags(value) {
  const tags = Array.isArray(value) ? value : String(value || "").split(",");
  return tags.map((tag) => String(tag).trim()).filter(Boolean).slice(0, 8);
}

function normalizeOwner(input = {}) {
  return {
    id: OWNER_ID, kind: "owner", readOnly: false, active: true,
    name: String(input.name || "Seu perfil").trim() || "Seu perfil",
    handle: String(input.handle || "@seuperfil").trim() || "@seuperfil",
    price: priceValue(input.price, 29.9), currency: "BRL",
    image: safeImage(input.image), cover: safeCover(input.cover, input.image),
    onlyfansUrl: safeUrl(input.onlyfansUrl, "https://onlyfans.com/"),
    bio: String(input.bio || ""), tags: normalizeTags(input.tags)
  };
}

function normalizeExternal(profile = {}, index = 0) {
  return {
    id: String(profile.id || `of-${Date.now()}-${index}`), kind: "onlyfans", readOnly: true,
    active: profile.active !== false,
    name: String(profile.name || "Perfil OnlyFans").trim() || "Perfil OnlyFans",
    handle: String(profile.handle || "@onlyfans").trim() || "@onlyfans",
    price: priceValue(profile.price), currency: profile.currency === "USD" ? "USD" : "BRL",
    image: safeImage(profile.image), cover: safeCover(profile.cover, profile.image),
    onlyfansUrl: safeUrl(profile.onlyfansUrl, "https://onlyfans.com/"),
    bio: String(profile.bio || ""), tags: normalizeTags(profile.tags)
  };
}

function normalizeSubscription(subscription = {}, index = 0) {
  return {
    id: String(subscription.id || `sub-${Date.now()}-${index}`),
    profileId: String(subscription.profileId || ""),
    profileName: String(subscription.profileName || "Plano"),
    price: priceValue(subscription.price), currency: subscription.currency === "USD" ? "USD" : "BRL",
    date: String(subscription.date || new Date().toISOString()),
    customerName: String(subscription.customerName || "Cliente"),
    status: ["demo", "pending"].includes(subscription.status) ? subscription.status : "demo",
    gateway: String(subscription.gateway || "")
  };
}

function normalizeState(input) {
  const base = clone(DEFAULT_STATE);
  if (!input || typeof input !== "object" || Array.isArray(input)) return base;
  const legacyIds = ["luna", "mia", "sofia", "theo", "alex"];
  const isLegacy = !input.owner && Array.isArray(input.profiles) && input.profiles.some((profile) => legacyIds.includes(profile.id));
  const sourceProfiles = isLegacy ? base.profiles : (Array.isArray(input.profiles) ? input.profiles : base.profiles);
  const normalized = {
    site: { ...base.site, ...(input.site || {}) },
    theme: input.theme === "dark" ? "dark" : "light",
    gateway: { ...base.gateway, ...(input.gateway || {}) },
    owner: normalizeOwner(input.owner || {}),
    profiles: sourceProfiles.map(normalizeExternal),
    favorites: Array.isArray(input.favorites) ? input.favorites.map(String) : [],
    subscriptions: Array.isArray(input.subscriptions) ? input.subscriptions.map(normalizeSubscription) : []
  };
  normalized.site.name = String(normalized.site.name || "onlyfans").trim() || "onlyfans";
  normalized.site.tagline = String(normalized.site.tagline || base.site.tagline);
  normalized.gateway.provider = normalized.gateway.provider === "bitpay" ? "bitpay" : "stripe";
  normalized.gateway.paymentUrl = safeUrl(normalized.gateway.paymentUrl, "");
  normalized.gateway.noRefunds = Boolean(normalized.gateway.noRefunds);
  normalized.gateway.autoCancel = Boolean(normalized.gateway.autoCancel);
  const ids = new Set(normalized.profiles.map((profile) => profile.id));
  normalized.favorites = normalized.favorites.filter((id) => ids.has(id));
  return normalized;
}

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_STORAGE_KEY);
    return saved ? normalizeState(JSON.parse(saved)) : clone(DEFAULT_STATE);
  } catch {
    return clone(DEFAULT_STATE);
  }
}

let state = loadState();
const ui = { query: "", filter: "all", view: "profile", currentProfileId: OWNER_ID, tab: "posts" };

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    showToast("Não foi possível salvar no navegador. Exporte um backup.", "info");
  }
}

function money(value, currency = "BRL") {
  try {
    return new Intl.NumberFormat(currency === "USD" ? "en-US" : "pt-BR", { style: "currency", currency }).format(Number(value) || 0);
  } catch {
    return `${currency} ${(Number(value) || 0).toFixed(2)}`;
  }
}

function profileMoney(profile) {
  return money(profile.price, profile.currency);
}

function activeProfiles() {
  return state.profiles.filter((profile) => profile.active);
}

function findProfile(id) {
  if (id === OWNER_ID) return state.owner;
  return state.profiles.find((profile) => profile.id === id);
}

function currentProfile() {
  return findProfile(ui.currentProfileId) || state.owner;
}

function isSubscribed(id) {
  return state.subscriptions.some((subscription) => subscription.profileId === id && subscription.status !== "cancelled");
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
  const realUrl = safeUrl(profile.onlyfansUrl, "https://onlyfans.com/");
  return `
    <article class="profile-card" data-action="open-profile" data-id="${escapeHtml(profile.id)}" tabindex="0" role="button" aria-label="Abrir perfil de ${escapeHtml(profile.name)}">
      <div class="card-cover">
        <img src="${escapeHtml(safeCover(profile.cover, profile.image))}" alt="Capa de ${escapeHtml(profile.name)}" loading="lazy" />
        <img class="card-avatar" src="${escapeHtml(safeImage(profile.image))}" alt="Foto de ${escapeHtml(profile.name)}" loading="lazy" />
        <button class="favorite-button ${isFavorite ? "active" : ""}" type="button" data-action="toggle-favorite" data-id="${escapeHtml(profile.id)}" aria-label="${isFavorite ? "Remover" : "Adicionar"} ${escapeHtml(profile.name)} dos favoritos" title="Favoritar">${icon("heart", 15)}</button>
        <a class="card-onlyfans" href="${escapeHtml(realUrl)}" target="_blank" rel="noopener noreferrer" data-action="external-link" aria-label="Abrir OnlyFans real de ${escapeHtml(profile.name)}" title="Abrir OnlyFans real">${icon("external", 14)}</a>
      </div>
      <div class="card-content">
        <div class="card-title-row"><h3>${escapeHtml(profile.name)}</h3><span class="verified" title="Perfil real do OnlyFans">${icon("check-circle", 16)}</span></div>
        <p class="card-handle">${escapeHtml(profile.handle)}</p>
        <div class="card-bottom">
          <div class="card-price"><small>ASSINATURA MENSAL</small><strong>${profileMoney(profile)} <span>/ mês</span></strong></div>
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
    const matchesFilter = ui.filter === "all" || ui.filter === "real" || (ui.filter === "favorites" && state.favorites.includes(profile.id));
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

function renderNavigation() {
  document.querySelectorAll(".side-nav").forEach((button) => {
    const action = button.dataset.action;
    const active = (ui.view === "discover" && action === "discover")
      || (ui.view === "profile" && ui.currentProfileId === OWNER_ID && action === "my-profile");
    button.classList.toggle("active", active);
  });
  const themeIcon = document.querySelector("[data-theme-icon]");
  if (themeIcon) themeIcon.innerHTML = icon(state.theme === "dark" ? "sun" : "moon");
}

function postLabels() {
  return ["Foto exclusiva", "Vídeo exclusivo", "Conteúdo exclusivo"];
}

function profilePageHtml(profile) {
  const isOwner = profile.id === OWNER_ID;
  const subscribed = isSubscribed(profile.id);
  const realUrl = safeUrl(profile.onlyfansUrl, "https://onlyfans.com/");
  const image = safeImage(profile.image);
  const cover = safeCover(profile.cover, profile.image);
  const postDate = isOwner ? "Agora" : "22 out, 2021";
  const feed = `
    <article class="feed-post">
      <div class="post-author"><img src="${escapeHtml(image)}" alt="" /><div class="post-author-info"><strong>${escapeHtml(profile.name)}</strong><span>${escapeHtml(profile.handle)}</span></div><time class="post-date">${postDate}</time><button class="post-more" type="button" data-action="locked-content" aria-label="Mais opções">${icon("more", 16)}</button></div>
      <p class="post-content">${escapeHtml(profile.bio || "Conteúdo exclusivo para assinantes.")}</p>
      <div class="post-media"><img src="${escapeHtml(cover)}" alt="Publicação de ${escapeHtml(profile.name)}" loading="lazy" /><span class="post-lock ${subscribed && !isOwner ? "unlocked" : ""}">${icon(subscribed && !isOwner ? "check-circle" : "lock", 19)}${subscribed && !isOwner ? "Conteúdo desbloqueado" : "Foto exclusiva"}</span></div>
      <div class="post-actions"><button type="button" data-action="locked-content">${icon("heart", 14)} Curtir</button><button type="button" data-action="locked-content">${icon("message", 14)} Comentar</button></div>
    </article>`;
  const media = `<div class="media-grid"><button class="media-item" type="button" data-action="locked-content" aria-label="Foto exclusiva"><img src="${escapeHtml(cover)}" alt="Mídia de ${escapeHtml(profile.name)}" loading="lazy" /><span>${icon("lock", 17)}</span></button></div>`;
  return `
    <div class="profile-cover">
      <img src="${escapeHtml(cover)}" alt="Capa de ${escapeHtml(profile.name)}" />
      <div class="cover-top"><button class="cover-back" type="button" data-action="discover" aria-label="Voltar para descoberta">${icon("arrow-left", 16)}</button><div class="cover-heading"><strong>${escapeHtml(profile.name)}</strong><div class="cover-stats"><span class="cover-stat">${icon("grid", 13)} 1</span><span class="cover-stat">${icon("heart", 13)} 1</span></div></div></div>
    </div>
    <div class="profile-identity"><img class="profile-avatar" src="${escapeHtml(image)}" alt="Foto de ${escapeHtml(profile.name)}" /><button class="share-button" type="button" data-action="share" aria-label="Compartilhar perfil" title="Compartilhar">${icon("share", 16)}</button></div>
    <div class="profile-copy">
      <div class="profile-name-line"><h1>${escapeHtml(profile.name)}</h1>${isOwner ? '<span class="owner-badge">SEU PERFIL</span>' : `<span class="verified">${icon("check-circle", 18)}</span>`}</div>
      <p class="profile-handle">${escapeHtml(profile.handle)}</p>
      <p class="profile-bio">${escapeHtml(profile.bio)}</p>
      ${isOwner ? `<button class="edit-profile-link" type="button" data-action="edit-owner">${icon("edit", 14)} Editar meu perfil</button>` : `<a class="edit-profile-link" href="${escapeHtml(realUrl)}" target="_blank" rel="noopener noreferrer" data-action="external-link">Abrir OnlyFans real ${icon("external", 14)}</a>`}
    </div>
    <div class="profile-divider"></div>
    <div class="main-subscribe"><span class="section-label">${isOwner ? "SEU PLANO MENSAL" : "ASSINATURA MENSAL"}</span><button class="subscribe-button ${subscribed && !isOwner ? "subscribed" : ""}" type="button" data-action="${isOwner ? "edit-owner" : "start-plan"}" data-id="${escapeHtml(profile.id)}"><span>${isOwner ? "Editar perfil" : subscribed ? "Assinado" : "Assinar"}</span><span>${isOwner ? profileMoney(profile) : `${profileMoney(profile)} / mês`}</span></button></div>
    <div class="profile-tabs" role="tablist"><button class="profile-tab ${ui.tab === "posts" ? "active" : ""}" type="button" role="tab" data-action="profile-tab" data-tab="posts">1 PUBLICAÇÃO</button><button class="profile-tab ${ui.tab === "media" ? "active" : ""}" type="button" role="tab" data-action="profile-tab" data-tab="media">1 MÍDIA</button></div>
    <div class="feed"><div class="feed-toolbar"><span>${ui.tab === "media" ? "MÍDIA DO PERFIL" : "RECENTE"}</span><div class="feed-toolbar-actions"><button type="button" data-action="locked-content" aria-label="Buscar">${icon("search", 14)}</button><button type="button" data-action="locked-content" aria-label="Grade">${icon("grid", 14)}</button><button type="button" data-action="locked-content" aria-label="Lista">${icon("list", 14)}</button></div></div>${ui.tab === "media" ? media : feed}</div>`;
}

function renderProfileView() {
  const profileView = document.getElementById("profile-view");
  const discoverView = document.getElementById("discover-view");
  if (!profileView || !discoverView) return;
  const isDiscover = ui.view === "discover";
  profileView.hidden = isDiscover;
  discoverView.hidden = !isDiscover;
  if (!isDiscover) profileView.innerHTML = profilePageHtml(currentProfile());
}

function renderRightRail() {
  const rail = document.getElementById("of-right-rail");
  if (!rail) return;
  if (ui.view === "discover") {
    rail.innerHTML = `<div class="subscription-card"><span class="section-label">CHECKOUT GLOBAL</span><div class="rail-note"><strong>Seu link, todos os planos</strong>Ao assinar qualquer perfil real, o checkout externo usa o link global configurado no seu painel.</div><button class="button button-secondary button-full button-small" type="button" data-action="open-dev">Configurar gateway</button></div><div class="rail-links"><a href="https://onlyfans.com/" target="_blank" rel="noopener noreferrer" data-action="external-link">OnlyFans real ${icon("external", 13)}</a></div>`;
    return;
  }
  const profile = currentProfile();
  const isOwner = profile.id === OWNER_ID;
  const subscribed = isSubscribed(profile.id);
  rail.innerHTML = `<div class="subscription-card"><span class="section-label">${isOwner ? "SEU PLANO MENSAL" : "ASSINATURA"}</span><button class="subscribe-button ${subscribed && !isOwner ? "subscribed" : ""}" type="button" data-action="${isOwner ? "edit-owner" : "start-plan"}" data-id="${escapeHtml(profile.id)}"><span>${isOwner ? "EDITAR PLANO" : subscribed ? "ASSINADO" : "ASSINAR"}</span><span>${isOwner ? profileMoney(profile) : `${profileMoney(profile)} por mês + impostos`}</span></button></div><div class="rail-links"><a href="https://onlyfans.com/privacy" target="_blank" rel="noopener noreferrer" data-action="external-link">Privacy</a><span>•</span><a href="https://onlyfans.com/legal" target="_blank" rel="noopener noreferrer" data-action="external-link">Cookie Notice</a><span>•</span><a href="https://onlyfans.com/terms" target="_blank" rel="noopener noreferrer" data-action="external-link">Terms of Service</a></div>`;
}

function renderAll() {
  document.documentElement.dataset.theme = state.theme;
  document.querySelectorAll("[data-brand-name]").forEach((element) => { element.textContent = state.site.name; });
  document.title = `${state.site.name} — ${ui.view === "discover" ? "Descobrir criadores" : "Meu perfil"}`;
  const subscriptionCount = document.getElementById("subscription-count");
  if (subscriptionCount) subscriptionCount.textContent = state.subscriptions.length;
  renderNavigation();
  renderProfileView();
  renderRightRail();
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
  ui.currentProfileId = id;
  ui.view = "profile";
  ui.tab = "posts";
  closeModal();
  closeDev();
  renderAll();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showDiscover() {
  ui.view = "discover";
  closeModal();
  closeDev();
  renderAll();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function gatewayName() {
  return state.gateway.provider === "bitpay" ? "BitPay" : "Stripe";
}

function checkoutSummary(profile) {
  return `<div class="checkout-summary"><img src="${escapeHtml(safeImage(profile.image))}" alt="" /><div><strong>${escapeHtml(profile.name)}</strong><span>${escapeHtml(profile.handle)} • Assinatura mensal</span></div><span class="checkout-price">${profileMoney(profile)}<small>/ mês</small></span></div>`;
}

function openCheckout(id) {
  const profile = findProfile(id);
  if (!profile || !profile.active) return;
  const paymentUrl = safeUrl(state.gateway.paymentUrl, "");
  if (paymentUrl) {
    openModal(`
      ${modalHeader("Finalizar assinatura", "Você será redirecionado para o checkout seguro.")}
      <div class="modal-body">
        ${checkoutSummary(profile)}
        <div class="demo-notice">${icon("lock")}<span><strong>Gateway configurado:</strong> ${gatewayName()}. O link pertence ao seu perfil; as informações exibidas são de ${escapeHtml(profile.name)}.</span></div>
        <a class="button button-primary button-full" href="${escapeHtml(paymentUrl)}" target="_blank" rel="noopener noreferrer" data-action="gateway-checkout" data-id="${escapeHtml(profile.id)}">Continuar para ${gatewayName()} ${icon("external", 16)}</a>
        <p class="plan-note">A cobrança e o Status da assinatura são gerenciados pelo gateway externo. Esta página registra apenas o checkout pendente.</p>
      </div>`);
    return;
  }
  openModal(`
    ${modalHeader("Assinar mensalmente", "Experimente o checkout sem fazer uma cobrança real.")}
    <div class="modal-body">
      ${checkoutSummary(profile)}
      <div class="demo-notice">${icon("info")}<span><strong>Modo demonstração.</strong> Configure o link global no modo desenvolvedor para usar o ${gatewayName()} real.</span></div>
      <form id="demo-checkout-form" data-id="${escapeHtml(profile.id)}">
        <div class="form-grid"><div class="field field-full"><label for="checkout-name">Seu nome</label><input id="checkout-name" name="name" required placeholder="Como podemos chamar você?" /></div><div class="field field-full"><label for="checkout-email">E-mail</label><input id="checkout-email" name="email" type="email" required placeholder="voce@exemplo.com" /></div></div>
        <button class="button button-primary button-full" type="submit">Simular assinatura de ${profileMoney(profile)} ${icon("arrow-right", 16)}</button>
        <p class="plan-note">Nenhum dado de cartão é solicitado e nenhuma cobrança é realizada.</p>
      </form>
    </div>`);
}

function recordGatewayCheckout(profile) {
  if (!profile) return;
  state.subscriptions.push({
    id: `sub-${Date.now()}-${Math.random().toString(16).slice(2)}`, profileId: profile.id,
    profileName: profile.name, price: profile.price, currency: profile.currency,
    date: new Date().toISOString(), customerName: "Checkout externo", status: "pending", gateway: gatewayName()
  });
  saveState();
  renderAll();
  showToast(`Checkout externo de ${profile.name} aberto.`);
}

function formatDate(value) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "Data inválida" : date.toLocaleDateString("pt-BR");
}

function openSubscriptions() {
  const subscriptions = state.subscriptions;
  const content = subscriptions.length ? `
    <div class="modal-body"><div class="editor-list">${subscriptions.map((subscription) => `
      <div class="editor-row"><span class="feature-icon">${icon("credit-card", 18)}</span><div class="editor-row-info"><strong>${escapeHtml(subscription.customerName)}</strong><span>${escapeHtml(subscription.profileName)} • ${escapeHtml(formatDate(subscription.date))} • ${money(subscription.price, subscription.currency)}/mês • ${subscription.status === "demo" ? "Simulação" : "Checkout externo pendente"}</span></div><button class="mini-button danger" type="button" data-action="cancel-subscription" data-id="${escapeHtml(subscription.id)}" title="Cancelar registro local">${icon("x", 15)}</button></div>`).join("")}</div><p class="dev-footnote">Registros locais não substituem o painel do gateway. Cancelamentos e reembolsos reais são gerenciados externamente.</p></div>` : `
    <div class="modal-body"><div class="empty-state"><span>${icon("credit-card", 22)}</span><h3>Você ainda não tem planos</h3><p>Escolha um perfil real e experimente o checkout.</p><button class="button button-primary button-small" type="button" data-action="explore">Explorar perfis</button></div></div>`;
  openModal(`${modalHeader("Meus planos", "Acompanhe os registros feitos neste navegador.")}${content}`);
}

function devPanelHtml() {
  const providerOptions = [
    { value: "stripe", label: "Stripe — global e com assinaturas" },
    { value: "bitpay", label: "BitPay — pagamentos em cripto" }
  ].map((option) => `<option value="${option.value}" ${state.gateway.provider === option.value ? "selected" : ""}>${option.label}</option>`).join("");
  return `
    <div class="dev-overlay" data-overlay="dev"><aside class="dev-panel" role="dialog" aria-modal="true" aria-label="Modo desenvolvedor">
      <div class="dev-header"><div><h2>Modo desenvolvedor</h2><p>Edite somente o seu perfil e configure o checkout global.</p></div><button class="close-button" type="button" data-action="close-dev" aria-label="Fechar">${icon("x", 17)}</button></div>
      <div class="dev-content">
        <section class="dev-section"><div class="dev-section-heading"><h3>Seu perfil</h3><span>Único editável</span></div><div class="owner-summary"><img src="${escapeHtml(safeImage(state.owner.image))}" alt="" /><div class="editor-row-info"><strong>${escapeHtml(state.owner.name)}</strong><span>${escapeHtml(state.owner.handle)} • ${profileMoney(state.owner)}/mês</span></div><button class="button button-secondary button-small" type="button" data-action="edit-profile" data-id="owner">${icon("edit", 14)} Editar</button></div></section>
        <section class="dev-section"><div class="dev-section-heading"><h3>Identidade e gateway global</h3><span>Configuração global</span></div>
          <form class="settings-form" id="site-settings-form">
            <div class="field"><label for="site-name">Nome da vitrine</label><input id="site-name" name="siteName" required maxlength="30" value="${escapeHtml(state.site.name)}" /></div>
            <div class="field"><label for="site-tagline">Texto de apresentação</label><textarea id="site-tagline" name="tagline" rows="2">${escapeHtml(state.site.tagline)}</textarea></div>
            <div class="field"><label for="gateway-provider">Gateway</label><select id="gateway-provider" name="provider">${providerOptions}</select></div>
            <div class="field"><label for="gateway-url">Link global de pagamento mensal</label><input id="gateway-url" name="paymentUrl" type="url" placeholder="https://buy.stripe.com/..." value="${escapeHtml(state.gateway.paymentUrl)}" /><span class="field-hint">Este link é usado em todos os checkouts, inclusive nos perfis reais.</span></div>
            <label class="checkbox-row"><input type="checkbox" name="noRefunds" ${state.gateway.noRefunds ? "checked" : ""} /> Preferência: sem reembolso automático</label>
            <label class="checkbox-row" style="margin-top:9px"><input type="checkbox" name="autoCancel" ${state.gateway.autoCancel ? "checked" : ""} /> Permitir cancelamento automático</label>
            <div class="form-actions"><button class="button button-primary button-small" type="submit">Salvar configuração</button></div>
          </form>
          <p class="gateway-note" style="margin-top:12px"><strong>Recomendação:</strong> use Stripe Payment Links para assinaturas mensais. Stripe permite reembolsos e cancelamentos conforme as regras da conta; BitPay é uma alternativa em cripto.</p>
        </section>
        <section class="dev-section"><div class="dev-section-heading"><h3>Perfis OnlyFans</h3><button class="button button-secondary button-small" type="button" data-action="add-profile">${icon("plus", 14)} Adicionar</button></div><div class="editor-list">${state.profiles.map((profile) => `
          <div class="editor-row"><img src="${escapeHtml(safeImage(profile.image))}" alt="" /><div class="editor-row-info"><strong>${escapeHtml(profile.name)}</strong><span><i class="status-dot"></i>Somente leitura • ${profileMoney(profile)}/mês</span></div><a class="mini-button" href="${escapeHtml(safeUrl(profile.onlyfansUrl, "https://onlyfans.com/"))}" target="_blank" rel="noopener noreferrer" data-action="external-link" title="Abrir OnlyFans real">${icon("external", 14)}</a></div>`).join("")}</div><p class="dev-footnote">Os perfis reais não podem ser editados. Para adicionar outro perfil, use Adicionar; ele será salvo como somente leitura.</p></section>
        <section class="dev-section"><div class="dev-section-heading"><h3>Backup e dados</h3><span>Local</span></div><div class="backup-actions"><button class="button button-secondary button-small" type="button" data-action="export-data">${icon("download", 14)} Exportar</button><button class="button button-secondary button-small" type="button" data-action="import-data">${icon("upload", 14)} Importar</button><button class="button button-danger button-small" type="button" data-action="reset-data">${icon("rotate", 14)} Restaurar demo</button></div><input id="import-file" type="file" accept=".json,application/json" hidden /><p class="dev-footnote">As alterações são salvas no localStorage deste navegador. Exporte um JSON para guardar uma cópia.</p></section>
      </div>
    </aside></div>`;
}

function renderDev() {
  const root = document.getElementById("dev-root");
  if (root) root.innerHTML = devPanelHtml();
  updateBodyLock();
}

function openMore() {
  openModal(`
    ${modalHeader("Mais", "Navegação da demonstração")}
    <div class="modal-body more-menu">
      <button type="button" data-action="discover">${icon("search")}<span>Descobrir criadores</span></button>
      <button type="button" data-action="open-subscriptions">${icon("credit-card")}<span>Meus planos</span></button>
      <button type="button" data-action="open-dev">${icon("code")}<span>Modo desenvolvedor</span></button>
      <button type="button" data-action="toggle-theme">${icon("moon")}<span>Alternar tema</span></button>
    </div>`);
}

function openDev() {
  closeModal();
  renderDev();
}

function openProfileEditor(id = OWNER_ID) {
  if (id !== OWNER_ID) {
    showToast("Somente o seu perfil pode ser editado.", "info");
    return;
  }
  const profile = state.owner;
  openModal(`
    ${modalHeader("Editar meu perfil", "Altere nome, foto, capa, bio e preço mensal.")}
    <div class="modal-body"><form id="owner-editor-form">
      <div class="image-upload"><img id="profile-image-preview" src="${escapeHtml(safeImage(profile.image))}" alt="Prévia da foto" /><input id="profile-image-file" type="file" accept="image/*" aria-label="Enviar foto do perfil" /></div>
      <div class="form-grid">
        <div class="field"><label for="profile-name">Nome</label><input id="profile-name" name="name" required maxlength="60" value="${escapeHtml(profile.name)}" /></div>
        <div class="field"><label for="profile-handle">Usuário</label><input id="profile-handle" name="handle" maxlength="60" value="${escapeHtml(profile.handle)}" /></div>
        <div class="field"><label for="profile-price">Preço mensal (R$)</label><input id="profile-price" name="price" type="number" min="0" step="0.01" required value="${escapeHtml(profile.price)}" /></div>
        <div class="field"><label for="profile-image-url">URL da foto</label><input id="profile-image-url" name="image" type="text" value="${escapeHtml(profile.image)}" placeholder="https://... ou envie uma imagem" /></div>
        <div class="field field-full"><label for="profile-cover-url">URL da capa</label><input id="profile-cover-url" name="cover" type="text" value="${escapeHtml(profile.cover)}" placeholder="https://..." /><input id="profile-cover-file" type="file" accept="image/*" aria-label="Enviar capa do perfil" /></div>
        <div class="field field-full"><label for="profile-onlyfans">Link real do OnlyFans (opcional)</label><input id="profile-onlyfans" name="onlyfansUrl" type="url" value="${escapeHtml(profile.onlyfansUrl)}" placeholder="https://onlyfans.com/..." /></div>
        <div class="field field-full"><label for="profile-bio">Bio</label><textarea id="profile-bio" name="bio" maxlength="300">${escapeHtml(profile.bio)}</textarea></div>
        <div class="field field-full"><label for="profile-tags">Interesses (separados por vírgula)</label><input id="profile-tags" name="tags" value="${escapeHtml(profile.tags.join(", "))}" /></div>
      </div>
      <div class="form-actions"><button class="button button-secondary" type="button" data-action="close-modal">Cancelar</button><button class="button button-primary" type="submit">Salvar meu perfil</button></div>
    </form></div>`, true);
}

function saveOwnerEditor(form) {
  const data = new FormData(form);
  state.owner = normalizeOwner({
    ...state.owner,
    name: String(data.get("name") || ""), handle: String(data.get("handle") || ""),
    price: Number(data.get("price")), image: String(data.get("image") || ""),
    cover: String(data.get("cover") || ""), onlyfansUrl: String(data.get("onlyfansUrl") || ""),
    bio: String(data.get("bio") || ""), tags: String(data.get("tags") || "")
  });
  saveState();
  closeModal();
  renderAll();
  if (document.querySelector(".dev-overlay")) renderDev();
  showToast("Seu perfil foi atualizado.");
}

function openExternalEditor() {
  openModal(`
    ${modalHeader("Adicionar perfil OnlyFans", "O novo perfil ficará somente leitura.")}
    <div class="modal-body"><form id="external-editor-form">
      <div class="image-upload"><img id="external-image-preview" src="${escapeHtml(DEFAULT_IMAGE)}" alt="Prévia da foto" /><input id="external-image-file" type="file" accept="image/*" aria-label="Enviar foto do perfil" /></div>
      <div class="form-grid">
        <div class="field"><label for="external-name">Nome</label><input id="external-name" name="name" required maxlength="60" placeholder="Nome do criador" /></div>
        <div class="field"><label for="external-handle">Usuário</label><input id="external-handle" name="handle" maxlength="60" placeholder="@perfil" /></div>
        <div class="field"><label for="external-price">Preço mensal</label><input id="external-price" name="price" type="number" min="0" step="0.01" required value="9.90" /></div>
        <div class="field"><label for="external-currency">Moeda</label><select id="external-currency" name="currency"><option value="USD">USD</option><option value="BRL">BRL</option></select></div>
        <div class="field field-full"><label for="external-image-url">URL da foto</label><input id="external-image-url" name="image" type="text" placeholder="https://... ou envie uma imagem" /></div>
        <div class="field field-full"><label for="external-cover-url">URL da capa (opcional)</label><input id="external-cover-url" name="cover" type="text" placeholder="https://..." /><input id="external-cover-file" type="file" accept="image/*" aria-label="Enviar capa do perfil" /></div>
        <div class="field field-full"><label for="external-onlyfans">Link real do OnlyFans</label><input id="external-onlyfans" name="onlyfansUrl" type="url" required placeholder="https://onlyfans.com/..." /></div>
        <div class="field field-full"><label for="external-bio">Bio</label><textarea id="external-bio" name="bio" maxlength="300"></textarea></div>
        <div class="field field-full"><label for="external-tags">Interesses (separados por vírgula)</label><input id="external-tags" name="tags" placeholder="Exclusivo, Bastidores" /></div>
      </div>
      <div class="form-actions"><button class="button button-secondary" type="button" data-action="close-modal">Cancelar</button><button class="button button-primary" type="submit">Adicionar como somente leitura</button></div>
    </form></div>`, true);
}

function saveExternalEditor(form) {
  const data = new FormData(form);
  const profile = normalizeExternal({
    name: String(data.get("name") || ""), handle: String(data.get("handle") || ""),
    price: Number(data.get("price")), currency: String(data.get("currency") || "USD"),
    image: String(data.get("image") || ""), cover: String(data.get("cover") || ""),
    onlyfansUrl: String(data.get("onlyfansUrl") || ""), bio: String(data.get("bio") || ""),
    tags: String(data.get("tags") || "")
  }, state.profiles.length);
  state.profiles.push(profile);
  saveState();
  closeModal();
  renderAll();
  if (document.querySelector(".dev-overlay")) renderDev();
  showToast("Perfil OnlyFans adicionado como somente leitura.");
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
  state.favorites = state.favorites.includes(id) ? state.favorites.filter((favoriteId) => favoriteId !== id) : [...state.favorites, id];
  saveState();
  renderProfiles();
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
    state = normalizeState(JSON.parse(await file.text()));
    saveState();
    closeModal();
    ui.currentProfileId = OWNER_ID;
    ui.view = "profile";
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
  ui.currentProfileId = OWNER_ID;
  ui.view = "profile";
  ui.query = "";
  ui.filter = "all";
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
    id: `sub-${Date.now()}`, profileId: profile.id, profileName: profile.name,
    price: profile.price, currency: profile.currency, date: new Date().toISOString(),
    customerName: String(data.get("name") || "Cliente"), status: "demo", gateway: ""
  };
  state.subscriptions.push(subscription);
  saveState();
  renderAll();
  openModal(`${modalHeader("Assinatura simulada")}<div class="modal-body"><div class="success-state"><span class="success-icon">${icon("check", 28)}</span><h3>Tudo certo, ${escapeHtml(subscription.customerName)}!</h3><p>Sua simulação do plano de <strong>${escapeHtml(profile.name)}</strong> foi registrada neste navegador. Nenhuma cobrança real foi feita.</p><button class="button button-primary" type="button" data-action="open-subscriptions">Ver meus planos</button></div></div>`);
  showToast("Assinatura de demonstração registrada.");
}

function cancelSubscription(id) {
  state.subscriptions = state.subscriptions.filter((subscription) => subscription.id !== id);
  saveState();
  renderAll();
  openSubscriptions();
  showToast("Registro local cancelado.", "info");
}

function shareProfile() {
  const profile = currentProfile();
  const url = safeUrl(profile.onlyfansUrl, window.location.href);
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(url).then(() => showToast("Link copiado.")).catch(() => showToast("Não foi possível copiar o link.", "info"));
  } else {
    showToast("Link do perfil pronto para compartilhar.", "info");
  }
}

function acceptCookies() {
  try { localStorage.setItem(COOKIE_KEY, "accepted"); } catch { /* localStorage pode estar bloqueado */ }
  const bar = document.getElementById("cookie-bar");
  if (bar) bar.hidden = true;
}

function readImageFile(file, inputId, previewId) {
  if (!file) return;
  if (file.size > 2 * 1024 * 1024) {
    showToast("Escolha uma imagem de até 2 MB.", "info");
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    const input = document.getElementById(inputId);
    const preview = document.getElementById(previewId);
    if (input) input.value = reader.result;
    if (preview) preview.src = reader.result;
  };
  reader.readAsDataURL(file);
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
  if (action === "gateway-checkout") {
    recordGatewayCheckout(findProfile(id));
    return;
  }
  if (["home", "discover", "my-profile", "explore"].includes(action)) event.preventDefault();
  switch (action) {
    case "accept-cookies": acceptCookies(); break;
    case "home":
    case "discover":
    case "explore": showDiscover(); break;
    case "my-profile": openProfile(OWNER_ID); break;
    case "toggle-theme": state.theme = state.theme === "dark" ? "light" : "dark"; saveState(); renderAll(); break;
    case "open-more": openMore(); break;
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
    case "profile-tab": ui.tab = actionElement.dataset.tab === "media" ? "media" : "posts"; renderProfileView(); break;
    case "edit-owner": openProfileEditor(OWNER_ID); break;
    case "edit-profile": openProfileEditor(id); break;
    case "add-profile": openExternalEditor(); break;
    case "locked-content": showToast("Assine o plano para desbloquear este conteúdo na demonstração.", "info"); break;
    case "share": shareProfile(); break;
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
  } else if (form.id === "owner-editor-form") {
    event.preventDefault();
    saveOwnerEditor(form);
  } else if (form.id === "external-editor-form") {
    event.preventDefault();
    saveExternalEditor(form);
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
  if (event.target.id === "profile-image-file") readImageFile(event.target.files[0], "profile-image-url", "profile-image-preview");
  if (event.target.id === "profile-cover-file") readImageFile(event.target.files[0], "profile-cover-url", "");
  if (event.target.id === "external-image-file") readImageFile(event.target.files[0], "external-image-url", "external-image-preview");
  if (event.target.id === "external-cover-file") readImageFile(event.target.files[0], "external-cover-url", "");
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
try {
  if (localStorage.getItem(COOKIE_KEY) === "accepted") document.getElementById("cookie-bar")?.remove();
} catch { /* localStorage pode estar bloqueado */ }
renderAll();
