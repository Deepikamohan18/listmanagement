const API_BASE = "https://reqres.in/api";

export async function api(path, { method = "GET", body, token, params } = {}) {
  const url = new URL(API_BASE + path);
  if (params) Object.entries(params).forEach(([k, v]) => url.searchParams.append(k, v));

  const headers = { "x-api-key": "reqres-free-v1" };
  if (body && !(body instanceof FormData)) headers["Content-Type"] = "application/json";
  if (token) headers["Authorization"] = `Bearer ${token}`;

  const res = await fetch(url.toString(), {
    method,
    headers,
    body: body ? (body instanceof FormData ? body : JSON.stringify(body)) : undefined,
  });

  if (!res.ok) {
    let text = `${res.status} ${res.statusText}`;
    try {
      const j = await res.json();
      if (j?.error) text = j.error;
    } catch {}
    throw new Error(text);
  }
  if (res.status === 204) return null;
  return res.json();
}