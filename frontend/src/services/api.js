const BASE_URL = "http://87.106.161.236:8000";

function getCookie(name) {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop().split(";").shift();
}

async function request(path, options = {}) {
  const xsrfToken = getCookie("XSRF-TOKEN");

  const res = await fetch(`${BASE_URL}${path}`, {
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      "X-XSRF-TOKEN": decodeURIComponent(xsrfToken || ""),
      ...(options.headers || {}),
    },
    ...options,
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || "API Error");
  }

  return res.json();
}
async function getCsrfCookie() {
  await fetch(`${BASE_URL}/sanctum/csrf-cookie`, {
    credentials: "include",
  });
}
export async function login(email, password) {
  await getCsrfCookie();

  return request("/api/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}

export async function logout() {
  return request("/api/logout", {
    method: "POST",
  });
}

export async function apiGet(path) {
  return request(`/api${path}`, {
    method: "GET",
  });
}

export async function apiPost(path, body) {
  return request(`/api${path}`, {
    method: "POST",
    body: JSON.stringify(body),
  });
}

export async function apiPut(path, body) {
  return request(`/api${path}`, {
    method: "PUT",
    body: JSON.stringify(body),
  });
}

export async function apiDelete(path) {
  return request(`/api${path}`, {
    method: "DELETE",
  });
}