(async () => {
  try {
    await API.requireRole("admin");
    const s = await API.request("/api/admin/summary");
    document.querySelector("#users").textContent = s.users;
    document.querySelector("#items").textContent = s.items;
    document.querySelector("#lostFound").textContent = `${s.lost} / ${s.found}`;
    document.querySelector("#pending").textContent = s.pendingClaims;
  } catch (e) { console.error(e); }
})();
