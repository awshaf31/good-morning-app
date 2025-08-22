import { UserFormData } from "../types/user";

// Base API URL
const BASE = "http://localhost:5001/api";

export async function submitUserData(data: UserFormData) {
  const res = await fetch(`${BASE}/submit`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

   // Handle non-OK responses
  if (!res.ok) {
    // try to parse json error
    try {
      const err = await res.json();
      throw new Error(err.detail || err.message || "Submit failed");
    } catch (e) {
      throw new Error("Submit failed");
    }
  }

  // Return JSON response on success
  return res.json();
}
