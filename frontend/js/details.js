(async () => {
  try {
    const user = await API.requireRole("student");
    const id = new URLSearchParams(location.search).get("id");
    if (!id) throw new Error("No item was selected.");
    const { item } = await API.request(`/api/items/${encodeURIComponent(id)}`);
    const media = item.image ? `<img class="detail-image" src="${API.escape(item.image)}" alt="${API.escape(item.title)}">` : '<div class="detail-placeholder">✦<span>No photo available</span></div>';
    document.querySelector("#detailContent").innerHTML = `<section class="detail-card"><div>${media}</div><div class="detail-info"><span class="type-tag ${item.type.toLowerCase()}">${item.type}</span><span class="item-category">${API.escape(item.category)}</span><h2>${API.escape(item.title)}</h2><p>${API.escape(item.description)}</p><div class="detail-facts"><div><small>LOCATION</small><b>${API.escape(item.location)}</b></div><div><small>DATE</small><b>${API.date(item.date)}</b></div><div><small>POSTED BY</small><b>${API.escape(item.postedBy?.name || "Campus member")}</b></div></div>${String(item.postedBy?._id) === String(user.id) ? '<p class="muted">This is your listing.</p>' : `<form id="claimForm"><label>Why do you believe this item belongs to you?<textarea name="message" rows="4" required maxlength="1000" placeholder="Share identifying details to help verify your claim..."></textarea></label><button class="btn btn-primary btn-block">Submit claim request →</button></form>`}</div></section>`;
    const form = document.querySelector("#claimForm");
    if (form) form.addEventListener("submit", async e => {
      e.preventDefault(); const button = form.querySelector("button"); button.disabled = true;
      try { await API.request("/api/claims", { method: "POST", body: JSON.stringify({ itemId: item._id, message: form.message.value }) }); showAlert("Your claim has been submitted.", "success", "#detailContent"); form.reset(); }
      catch (err) { showAlert(err.message, "error", "#detailContent"); }
      finally { button.disabled = false; }
    });
  } catch (e) { document.querySelector("#detailContent").innerHTML = `<div class="empty-state">${API.escape(e.message)}</div>`; }
})();
