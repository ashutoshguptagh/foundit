(async () => {
  try {
    const user = await API.requireRole("student");
    document.querySelector("#greeting").textContent = `Welcome back, ${user.name.split(" ")[0]}`;
    const { items } = await API.request("/api/items");
    document.querySelector("#countAll").textContent = items.length;
    document.querySelector("#countLost").textContent = items.filter(i => i.type === "LOST").length;
    document.querySelector("#countFound").textContent = items.filter(i => i.type === "FOUND").length;
    document.querySelector("#recentItems").innerHTML = items.length ? items.slice(0, 6).map(itemCard).join("") : '<div class="empty-state">No listings yet. Be the first to post an item!</div>';
  } catch (e) { console.error(e); }
})();
