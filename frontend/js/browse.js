(async () => {
  try {
    await API.requireRole("student");
    const cats = await API.request("/api/categories");
    document.querySelector("#categoryFilter").innerHTML += cats.categories.map(c => `<option value="${API.escape(c)}">${API.escape(c)}</option>`).join("");
    async function load() {
      const params = new URLSearchParams();
      if (document.querySelector("#searchInput").value.trim()) params.set("q", document.querySelector("#searchInput").value.trim());
      if (document.querySelector("#typeFilter").value) params.set("type", document.querySelector("#typeFilter").value);
      if (document.querySelector("#categoryFilter").value) params.set("category", document.querySelector("#categoryFilter").value);
      const { items } = await API.request(`/api/items?${params}`);
      document.querySelector("#resultCount").textContent = `${items.length} result(s)`;
      document.querySelector("#itemsGrid").innerHTML = items.length ? items.map(itemCard).join("") : '<div class="empty-state">No matching listings found. Try another search.</div>';
    }
    document.querySelector("#searchBtn").addEventListener("click", load);
    document.querySelector("#searchInput").addEventListener("keydown", e => { if (e.key === "Enter") load(); });
    document.querySelector("#typeFilter").addEventListener("change", load);
    document.querySelector("#categoryFilter").addEventListener("change", load);
    await load();
  } catch (e) { console.error(e); }
})();
