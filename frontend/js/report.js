(async () => {
  try {
    await API.requireRole("student");
    const { categories } = await API.request("/api/categories");
    document.querySelector("#category").innerHTML += categories.map(c => `<option value="${API.escape(c)}">${API.escape(c)}</option>`).join("");
    const form = document.querySelector("#itemForm");
    form.date.value = new Date().toISOString().slice(0, 10);
    form.addEventListener("submit", async e => {
      e.preventDefault();
      const button = form.querySelector("button[type=submit]"); button.disabled = true; button.textContent = "Publishing...";
      try {
        const result = await API.request("/api/items", { method: "POST", body: new FormData(form) });
        location.href = `/student/item-details.html?id=${encodeURIComponent(result.item._id)}`;
      } catch (err) { showAlert(err.message); }
      finally { button.disabled = false; button.textContent = "Publish listing →"; }
    });
  } catch (e) { console.error(e); }
})();
