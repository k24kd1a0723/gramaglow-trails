const authForm = document.getElementById("authForm");
const authMessage = document.getElementById("authMessage");
const authSubmitBtn = document.getElementById("authSubmitBtn");
const nameField = document.getElementById("nameField");
const nameInput = document.getElementById("nameInput");
const emailInput = document.getElementById("emailInput");
const passwordInput = document.getElementById("passwordInput");
const tabs = document.querySelectorAll(".auth-tab");

let mode = "login";

async function verifySession() {
  const token = localStorage.getItem("ruralTourismToken");
  if (!token) return;
  const response = await fetch("/api/session", {
    headers: { Authorization: `Bearer ${token}` }
  });
  const data = await response.json();
  if (data.user) {
    window.location.href = "/index.html";
  }
}

function setMode(nextMode) {
  mode = nextMode;
  tabs.forEach((tab) => tab.classList.toggle("is-active", tab.dataset.mode === nextMode));
  nameField.classList.toggle("hidden", nextMode !== "register");
  authSubmitBtn.textContent = nextMode === "login" ? "Login" : "Create Account";
  authMessage.textContent = "";
  authMessage.className = "auth-message";
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => setMode(tab.dataset.mode));
});

authForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  authMessage.textContent = "Please wait...";
  authMessage.className = "auth-message";

  const payload = {
    email: emailInput.value.trim(),
    password: passwordInput.value
  };

  if (mode === "register") {
    payload.name = nameInput.value.trim();
  }

  const endpoint = mode === "login" ? "/api/auth/login" : "/api/auth/register";
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  const data = await response.json();

  if (!response.ok) {
    authMessage.textContent = data.error || "Authentication failed";
    authMessage.className = "auth-message error-text";
    return;
  }

  localStorage.setItem("ruralTourismToken", data.token);
  localStorage.setItem("ruralTourismUser", JSON.stringify(data.user));
  authMessage.textContent = "Success. Redirecting to your portal...";
  authMessage.className = "auth-message success-text";
  window.setTimeout(() => {
    window.location.href = "/index.html";
  }, 600);
});

verifySession();
