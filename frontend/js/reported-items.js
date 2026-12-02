(async () => {
  await API.requireRole("student");
  const container = document.querySelector("#reportedList");
  try {
    const { items } = await API.request("/api/items/my");
    if (!items.length) {
      container.innerHTML = '<div class="empty-state">You have not reported any items yet. <a class="text-link" href="/student/report-item.html">Report an item →</a></div>';
      return;
    }
    container.innerHTML = items.map(itemCard).join("");
  } catch (err) {
    showAlert(err.message);
    container.innerHTML = '<div class="empty-state">Could not load your reported items.</div>';
  }
})();