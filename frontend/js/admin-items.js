(async () => {
  try {
    await API.requireRole("admin");
    const { items } = await API.request("/api/admin/items");
    const host = document.querySelector("#adminItems");
    host.innerHTML = items.length ? `<table><thead><tr><th>Item</th><th>Type</th><th>Posted by</th><th>Location</th><th>Status</th><th>Action</th></tr></thead><tbody>${items.map(i => `<tr><td>${API.escape(i.title)}<small>${API.escape(i.category)}</small></td><td>${i.type}</td><td>${API.escape(i.postedBy?.name || "Unknown")}</td><td>${API.escape(i.location)}</td><td>${i.status}</td><td><button class="btn btn-danger btn-small" data-delete="${i._id}">Delete</button></td></tr>`).join("")}</tbody></table>` : '<div class="empty-state">No listings yet.</div>';
    host.addEventListener("click", async e => {
      const btn = e.target.closest("[data-delete]"); if (!btn || !confirm("Delete this listing and its claims?")) return;
      try { await API.request(`/api/items/${btn.dataset.delete}`, { method: "DELETE" }); location.reload(); } catch (err) { alert(err.message); }
    });
  } catch (e) { console.error(e); }
})();
