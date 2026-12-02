const loginForm = document.querySelector("#loginForm");
const registerForm = document.querySelector("#registerForm");
function goToDashboard(user) {
  localStorage.setItem("foundit_user", JSON.stringify(user));
  location.href = user.role === "admin" ? "/admin/dashboard.html" : "/student/dashboard.html";
}
if (loginForm) loginForm.addEventListener("submit", async e => {
  e.preventDefault();
  const button = loginForm.querySelector("button"); button.disabled = true; button.textContent = "Signing in...";
  try {
    const data = await API.request("/api/auth/login", { method: "POST", body: JSON.stringify(Object.fromEntries(new FormData(loginForm))) });
    localStorage.setItem("foundit_token", data.token); goToDashboard(data.user);
  } catch (err) { showAlert(err.message); }
  finally { button.disabled = false; button.innerHTML = 'Log in <span>→</span>'; }
});
if (registerForm) registerForm.addEventListener("submit", async e => {
  e.preventDefault();
  const button = registerForm.querySelector("button"); button.disabled = true; button.textContent = "Creating account...";
  try {
    const data = await API.request("/api/auth/register", { method: "POST", body: JSON.stringify(Object.fromEntries(new FormData(registerForm))) });
    localStorage.setItem("foundit_token", data.token); goToDashboard(data.user);
  } catch (err) { showAlert(err.message); }
  finally { button.disabled = false; button.innerHTML = 'Create account <span>→</span>'; }
});
