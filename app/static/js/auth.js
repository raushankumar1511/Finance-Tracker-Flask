// auth.js
function parseJwt(token) {
  if (!token) return null;
  try {
    const base64Url = token.split(".")[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split("")
        .map(function (c) {
          return "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2);
        })
        .join("")
    );
    return JSON.parse(jsonPayload);
  } catch (e) {
    console.error("Failed to parse JWT", e);
    return null;
  }
}

function isAuthenticated() {
  const token = localStorage.getItem("access_token");
  if (!token) return false;

  try {
    const payload = parseJwt(token);
    const expTime = payload.exp * 1000;
    return Date.now() < expTime;
  } catch (e) {
    console.error("Token validation failed", e);
    return false;
  }
}

async function authFetch(url, options = {}) {
  let token = localStorage.getItem("access_token");

  // Refresh token if expired
  if (token && !isAuthenticated()) {
    const refreshed = await refreshAccessToken();
    if (!refreshed) {
      logout();
      window.location.href = "/login";
      return;
    }
    token = localStorage.getItem("access_token");
  }

  const headers = {
    "Content-Type": "application/json",
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers,
  };

  const response = await fetch(url, {
    ...options,
    headers,
  });

  if (response.status === 401) {
    // Handle unauthorized - try refresh and retry once
    const refreshed = await refreshAccessToken();
    if (refreshed) {
      return authFetch(url, options);
    }
    logout();
    window.location.href = "/login";
  }

  return response;
}

async function refreshAccessToken() {
  const refreshToken = localStorage.getItem("refresh_token");
  if (!refreshToken) return false;

  try {
    const response = await fetch("/api/auth/refresh-token", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ refresh_token: refreshToken }),
    });

    if (!response.ok) {
      throw new Error("Token refresh failed");
    }

    const data = await response.json();
    localStorage.setItem("access_token", data.access_token);
    updateAuthUI();
    return true;
  } catch (e) {
    console.error("Token refresh failed", e);
    return false;
  }
}

function logout() {
  localStorage.removeItem("access_token");
  localStorage.removeItem("refresh_token");
  updateAuthUI();
}

function updateAuthUI() {
  const isLoggedIn = isAuthenticated();
  const authOnly = document.querySelectorAll(".auth-only");
  const guestOnly = document.querySelectorAll(".guest-only");

  authOnly.forEach((el) => (el.style.display = isLoggedIn ? "block" : "none"));
  guestOnly.forEach((el) => (el.style.display = isLoggedIn ? "none" : "block"));

  // Add logout handler
  const logoutLink = document.getElementById("logout-link");
  if (logoutLink) {
    logoutLink.onclick = function (e) {
      e.preventDefault();
      logout();
      window.location.href = "/login";
    };
  }
}

// Initialize on page load
document.addEventListener("DOMContentLoaded", function () {
  updateAuthUI();

  // Periodically check token expiration
  setInterval(() => {
    if (isAuthenticated()) {
      refreshAccessToken();
    }
  }, 5 * 60 * 1000); // Check every 5 minutes
});
