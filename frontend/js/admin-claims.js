(async () => {
  try {
    await API.requireRole("admin");
    const { claims } = await API.request("/api/admin/claims");
    const host = document.querySelector("#adminClaims");
    host.innerHTML = claims.length ? `<table><thead><tr><th>Item</th><th>Claimant</th><th>Claim message</th><th>Status</th><th>Action</th></tr></thead><tbody>${claims.map(c => `<tr><td>${API.escape(c.item?.title || "Deleted item")}</td><td>${API.escape(c.claimant?.name || "Unknown")}<small>${API.escape(c.claimant?.email || "")}</small></td><td>${API.escape(c.message)}</td><td><span class="status-pill ${c.status.toLowerCase()}">${c.status}</span></td><td>${c.status === "PENDING" ? `<button class="btn btn-primary btn-small" data-review="${c._id}" data-status="APPROVED">Approve</button> <button class="btn btn-danger btn-small" data-review="${c._id}" data-status="REJECTED">Reject</button>` : "Reviewed"}</td></tr>`).join("")}</tbody></table>` : '<div class="empty-state">No claim requests yet.</div>';
    host.addEventListener("click", async e => {
      const btn = e.target.closest("[data-review]"); if (!btn) return;
      if (!confirm(`Are you sure you want to ${btn.dataset.status.toLowerCase()} this claim?`)) return;
      try { await API.request(`/api/admin/claims/${btn.dataset.review}`, { method: "PATCH", body: JSON.stringify({ status: btn.dataset.status }) }); location.reload(); }
      catch (err) { alert(err.message); }
    });
  } catch (e) { console.error(e); }
})();
