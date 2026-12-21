const form = document.getElementById("search-form");
const codeInput = document.getElementById("code-input");
const statusEl = document.getElementById("status");
const resultEl = document.getElementById("result");

function formatList(items, formatter) {
  if (!Array.isArray(items) || items.length === 0) return "N/A";
  const mapped = items.map(formatter).filter(Boolean);
  return mapped.length ? mapped.join(", ") : "N/A";
}

function renderCountry(country) {
  const name = country.name || "Unknown Country";
  const codes = [country.alpha2Code, country.alpha3Code].filter(Boolean).join(" / ");
  const capital = Array.isArray(country.capital)
    ? country.capital.join(", ") || "N/A"
    : country.capital || "N/A";
  const regionText = [country.region, country.subregion].filter(Boolean).join(" — ") || "N/A";
  const population =
    typeof country.population === "number" ? country.population.toLocaleString() : "N/A";
  const area =
    typeof country.area === "number" ? `${country.area.toLocaleString()} km²` : "N/A";

  const currencies = formatList(country.currencies, (c) => {
    if (typeof c === "string") return c;
    if (!c || !c.name) return null;
    return c.code ? `${c.name} (${c.code})` : c.name;
  });

  const languages = formatList(country.languages, (l) =>
    typeof l === "string" ? l : l?.name
  );

  const flagUrl = country.flag || country.flags?.svg || country.flags?.png || "";
  const flagHtml = flagUrl
    ? `<img src="${flagUrl}" alt="Flag of ${name}" width="64" />`
    : "";

  resultEl.innerHTML = `
    <div class="country-header">
      ${flagHtml}
      <div>
        <h2>${name}</h2>
        <p>${codes || "N/A"}</p>
      </div>
    </div>
    <dl>
      <dt>Capital</dt><dd>${capital}</dd>
      <dt>Region</dt><dd>${regionText}</dd>
      <dt>Population</dt><dd>${population}</dd>
      <dt>Area</dt><dd>${area}</dd>
      <dt>Currencies</dt><dd>${currencies}</dd>
      <dt>Languages</dt><dd>${languages}</dd>
    </dl>
  `;
}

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
    renderCountry(data);
    statusEl.textContent = "";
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