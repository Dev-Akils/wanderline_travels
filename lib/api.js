// // export const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
// // export const API = 'https://wanderline-travels.vercel.app/';
// export const API = process.env.NEXT_PUBLIC_API_URL || "";
// export async function api(path, { token, method = 'GET', body } = {}) {
//   const res = await fetch(API + path, {
//     method,
//     headers: { 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }) },
//     body: body && JSON.stringify(body),
//   });
//   const data = await res.json().catch(() => ({}));
//   if (!res.ok) throw Object.assign(new Error(data.message || 'Request failed'), { status: res.status });
//   return data;
// }

export const API = "";

export async function api(path, { token, method = "GET", body } = {}) {
  const res = await fetch(`${API}/api${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token && {
        Authorization: `Bearer ${token}`
      })
    },
    body: body ? JSON.stringify(body) : undefined
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw Object.assign(
      new Error(data.message || "Request failed"),
      { status: res.status }
    );
  }

  return data;
}
