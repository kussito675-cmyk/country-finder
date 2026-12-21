const form = document.getElementById("search-form");
const codeInput = document.getElementById("code-input");
const statusEl = document.getElementById("status");
const resultEl = document.getElementById("result");

async function fetchCountry(code) {
  statusEl.textContent = "Loading...";
  resultEl.textContent = "";

  try {
    const url = `https://countries.dev/alpha/${encodeURIComponent(code)}`;
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(
        response.status === 404
          ? `Country not found for code "${code}".`
          : `Request failed (HTTP ${response.status}).`
      );
    }

    const data = await response.json();
    console.log("Fetched country:", data);
    statusEl.textContent = `Loaded: ${data.name ?? code}`;
    return data;
  } catch (error) {
    statusEl.textContent = error.message || "Unable to fetch country data.";
    return null;
  }
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const code = codeInput.value.trim().toUpperCase();
  if (!code) return;
  await fetchCountry(code);
});