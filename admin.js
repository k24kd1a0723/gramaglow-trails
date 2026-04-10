const token = localStorage.getItem("ruralTourismToken");
if (!token) {
  window.location.href = "/login.html";
}

const adminIdentity = document.getElementById("adminIdentity");
const summaryCards = document.getElementById("summaryCards");
const adminMessage = document.getElementById("adminMessage");
const placeForm = document.getElementById("placeForm");
const festivalForm = document.getElementById("festivalForm");
const notificationForm = document.getElementById("notificationForm");

function authHeaders() {
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`
  };
}

async function fetchJson(url, options = {}) {
  const response = await fetch(url, options);
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error || "Request failed");
  }
  return data;
}

function showMessage(message, isError = false) {
  adminMessage.textContent = message;
  adminMessage.className = `auth-message ${isError ? "error-text" : "success-text"}`;
}

async function loadAdmin() {
  const session = await fetchJson("/api/session", {
    headers: { Authorization: `Bearer ${token}` }
  });
  if (!session.user || session.user.role !== "admin") {
    window.location.href = "/index.html";
    return;
  }
  adminIdentity.textContent = `${session.user.name} (${session.user.email})`;

  const summary = await fetchJson("/api/admin/summary", {
    headers: { Authorization: `Bearer ${token}` }
  });

  summaryCards.innerHTML = Object.entries(summary.counts).map(([key, value]) => `
    <article class="transport-card">
      <span class="pill">${key}</span>
      <h3>${value}</h3>
    </article>
  `).join("");
}

placeForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  try {
    await fetchJson("/api/admin/places", {
      method: "POST",
      headers: authHeaders(),
      body: JSON.stringify({
        name: document.getElementById("placeAdminName").value.trim(),
        village: document.getElementById("placeVillage").value.trim(),
        type: document.getElementById("placeType").value.trim(),
        description: document.getElementById("placeDescription").value.trim(),
        distanceText: document.getElementById("placeDistance").value.trim(),
        transport: document.getElementById("placeTransport").value.trim(),
        incomeSupport: document.getElementById("placeIncome").value.trim(),
        mapUrl: document.getElementById("placeMapUrl").value.trim(),
        image: document.getElementById("placeImage").value.trim(),
        lat: document.getElementById("placeLat").value,
        lng: document.getElementById("placeLng").value
      })
    });
    placeForm.reset();
    showMessage("Hidden place added successfully.");
    loadAdmin();
  } catch (error) {
    showMessage(error.message, true);
  }
});

festivalForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  try {
    await fetchJson("/api/admin/festivals", {
      method: "POST",
      headers: authHeaders(),
      body: JSON.stringify({
        title: document.getElementById("festivalTitle").value.trim(),
        village: document.getElementById("festivalVillage").value.trim(),
        town: document.getElementById("festivalTown").value.trim(),
        date: document.getElementById("festivalDate").value,
        description: document.getElementById("festivalDescription").value.trim(),
        transportNote: document.getElementById("festivalTransport").value.trim()
      })
    });
    festivalForm.reset();
    showMessage("Festival added successfully.");
    loadAdmin();
  } catch (error) {
    showMessage(error.message, true);
  }
});

notificationForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  try {
    await fetchJson("/api/admin/notifications", {
      method: "POST",
      headers: authHeaders(),
      body: JSON.stringify({
        title: document.getElementById("notifyTitle").value.trim(),
        message: document.getElementById("notifyMessage").value.trim()
      })
    });
    notificationForm.reset();
    showMessage("Notification published successfully.");
    loadAdmin();
  } catch (error) {
    showMessage(error.message, true);
  }
});

loadAdmin().catch(() => {
  window.location.href = "/index.html";
});
