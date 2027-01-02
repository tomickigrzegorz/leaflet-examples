/* global L, MapTrackPos */
/**
 * Share and restore a map view with map-track-pos.
 * https://github.com/utilmind/map-track-pos
 */

const storageKey = "leaflet-examples.share-map-view";
const map = L.map("map");
const modes = document.querySelector("fieldset");
const link = document.querySelector("#hash");
const coordinates = link.querySelector("span");
const hint = document.querySelector("#hint");
const copy = document.querySelector("#copy");
const statusText = copy.querySelector("span");

// A shared link takes priority over any view saved in this browser.
// Handle moveend ourselves so we can switch formats without rebinding.
map.restoreViewport([52.22977, 21.01178, 14], {
  storageKey: location.hash ? false : storageKey,
  track: false,
  animate: false,
});

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution:
    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
}).addTo(map);

// Bounds links separate the two corners with an "x".
const format = location.hash.includes("x") ? "bounds" : "center-zoom";
modes.querySelector(`[value="${format}"]`).checked = true;

function updateLink(event) {
  const mode = modes.querySelector(":checked").value;
  // A different screen may show extra area. Keep the original link until an edit.
  if (event || !map.isViewportRestored) {
    MapTrackPos.trackMapViewport(map, { mode, storageKey });
  }

  // Inside the gallery, location belongs to the standalone example.
  link.href = location.href;
  coordinates.textContent = location.hash;
  hint.textContent =
    mode === "bounds"
      ? "Fit the whole area on any screen"
      : "Keep the same center and zoom";
  statusText.textContent = "Copy link";
}

map.on("moveend", updateLink);
modes.addEventListener("change", updateLink);
updateLink();

let feedbackTimer;
copy.addEventListener("click", async () => {
  const url = link.href;
  try {
    await navigator.clipboard.writeText(url);
    if (url === link.href) {
      statusText.textContent = "Copied!";
      clearTimeout(feedbackTimer);
      feedbackTimer = setTimeout(() => {
        statusText.textContent = "Copy link";
      }, 2000);
    }
  } catch {
    window.prompt("Copy the map link:", url);
  }
});
