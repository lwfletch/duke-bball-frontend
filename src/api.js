const BASE_URL = import.meta.env.VITE_API_URL;
const API_KEY = import.meta.env.VITE_API_KEY;

const headers = {
  "Content-Type": "application/json",
  "x-api-key": API_KEY,
};

export async function fetchPlayers() {
  const res = await fetch(`${BASE_URL}/players`, { headers });
  if (!res.ok) throw new Error("Failed to fetch players");
  return res.json();
}
