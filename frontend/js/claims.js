(async () => {
  try {
    await API.requireRole("student");
    const { claims } = await API.request("/api/claims/my");
    document.querySelector("#claimsList").innerHTML = claims.length ? claims.map(c => `<article class="claim-card"><div class="claim-thumb">${c.item?.image ? `<img src="${API.escape(c.item.image)}">` : "◇"}</div><div class="claim-main"><span class="item-category">${API.escape(c.item?.type || "ITEM")}</span><h3>${API.escape(c.item?.title || "Listing unavailable")}</h3><p>${API.escape(c.message)}</p><small class="muted">Submitted ${API.date(c.createdAt)}</small></div><span class="status-pill ${c.status.toLowerCase()}">${c.status}</span></article>`).join("") : '<div class="empty-state">You have not submitted any claims yet. Browse listings to get started.</div>';
  } catch (e) { console.error(e); }
})();
