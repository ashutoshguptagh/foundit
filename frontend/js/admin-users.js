(async () => {
  try {
    await API.requireRole("admin");
    const { users } = await API.request("/api/admin/users");
    document.querySelector("#adminUsers").innerHTML = users.length ? `<table><thead><tr><th>Name</th><th>Email</th><th>Joined</th></tr></thead><tbody>${users.map(u => `<tr><td>${API.escape(u.name)}</td><td>${API.escape(u.email)}</td><td>${API.date(u.createdAt)}</td></tr>`).join("")}</tbody></table>` : '<div class="empty-state">No students registered yet.</div>';
  } catch (e) { console.error(e); }
})();
