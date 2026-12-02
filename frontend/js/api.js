const API = {
  token: () => localStorage.getItem("foundit_token"),
  async request(url, options = {}) {
    const headers = { ...(options.headers || {}) };
    if (API.token()) headers.Authorization = `Bearer ${API.token()}`;
    if (options.body && !(options.body instanceof FormData)) headers["Content-Type"] = "application/json";
    const response = await fetch(url, { ...options, headers });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      if (response.status === 401 && API.token()) API.logout();
      throw new Error(data.message || `Request failed (${response.status}).`);
    }
    return data;
  },
  async me() {
    if (!API.token()) { location.href = "/login.html"; throw new Error("Please log in."); }
    try { return (await API.request("/api/auth/me")).user; }
    catch (e) { location.href = "/login.html"; throw e; }
  },
  async requireRole(role) {
    const user = await API.me();
    if (role && user.role !== role) {
      location.href = user.role === "admin" ? "/admin/dashboard.html" : "/student/dashboard.html";
      throw new Error("You do not have permission to view this page.");
    }
    document.querySelectorAll("#sideName").forEach(el => el.textContent = user.name);
    document.querySelectorAll("#avatar").forEach(el => el.textContent = user.name.charAt(0).toUpperCase());
    document.querySelectorAll("[data-logout]").forEach(el => el.addEventListener("click", API.logout));
    const sidebar = document.querySelector(".sidebar");
    if (sidebar && !sidebar.querySelector(".menu-toggle")) {
      const toggle = document.createElement("button");
      toggle.type = "button";
      toggle.className = "menu-toggle";
      toggle.setAttribute("aria-label", "Toggle navigation");
      toggle.setAttribute("aria-expanded", "false");
      toggle.textContent = "☰";
      toggle.addEventListener("click", () => {
        const open = sidebar.classList.toggle("open");
        toggle.setAttribute("aria-expanded", String(open));
        toggle.textContent = open ? "✕" : "☰";
      });
      sidebar.prepend(toggle);
      sidebar.querySelectorAll("a.side-link").forEach(link => link.addEventListener("click", () => {
        sidebar.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.textContent = "☰";
      }));
    }
    return user;
  },
  logout() { localStorage.removeItem("foundit_token"); localStorage.removeItem("foundit_user"); location.href = "/login.html"; },
  escape(value = "") {
    return String(value).replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  },
  date(value) { return value ? new Date(value).toLocaleDateString() : "Date not provided"; },
  image(src) { return src ? src : ""; }
};
function showAlert(message, type = "error", target = "#alert") {
  const el = document.querySelector(target);
  if (!el) return;
  el.textContent = message;
  el.className = `alert ${type}`;
}
function itemCard(item) {
  const title = API.escape(item.title);
  const image = item.image ? `<img src="${API.escape(item.image)}" alt="${title}">` : `<div class="item-placeholder"><span>${item.type === "LOST" ? "⌕" : "✦"}</span><small>Photo not added</small></div>`;
  return `<article class="item-card"><a class="item-image" href="/student/item-details.html?id=${encodeURIComponent(item._id)}">${image}<span class="type-tag ${item.type.toLowerCase()}">${item.type}</span></a><div class="item-card-body"><span class="item-category">${API.escape(item.category)}</span><h3><a href="/student/item-details.html?id=${encodeURIComponent(item._id)}">${title}</a></h3><p>⌖ ${API.escape(item.location)}</p><div class="item-meta"><span>${API.date(item.date)}</span><span>By ${API.escape(item.postedBy?.name || "Campus member")}</span></div></div></article>`;
}
