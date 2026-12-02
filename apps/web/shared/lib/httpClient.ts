import axios from "axios";

// Public traffic for the Nest service is mounted at /api. On Vercel the
// browser calls that same-origin path. NEXT_PUBLIC_API_URL is only for split
// local processes (Next on :3000, Nest on :4000). A service binding cannot
// supply this value: the caller is the browser, and bindings are runtime-only
// inside functions.
const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || "/api";

export const httpClient = axios.create({
  baseURL: apiBaseUrl,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});
