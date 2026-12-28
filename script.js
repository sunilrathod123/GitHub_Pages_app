(function () {
  "use strict";
  const config = window.WEDDING || WEDDING;
  const byId = (id) => document.getElementById(id);
  const setText = (id, value) => {
    if (byId(id) && value !== undefined) byId(id).textContent = value;
  };

  document.title = `${config.groomName} & ${config.brideName} | Wedding Invitation`;
  setText("groom-name", config.groomName);
  setText("bride-name", config.brideName);
  setText("signature-groom", config.groomName);
  setText("signature-bride", config.brideName);
  setText("hero-date", config.dateDisplay);
  setText("hero-time", config.mainTime);
  setText("venue-time", config.mainTime);
  setText("invitation-message", config.invitationMessage);
  setText("venue-name", config.venueName);
  setText("venue-address", config.venueAddress);
  setText("venue-city", config.venueCity);
  setText("family-signature", config.familySignature);

  const mapLink = byId("maps-link");
  if (mapLink && config.mapsUrl) mapLink.href = config.mapsUrl;

  const eventContainer = byId("events");
  if (eventContainer && Array.isArray(config.events)) {
    eventContainer.innerHTML = config.events.map(event => `
      <article class="event-card">
        <div class="event-icon">${escapeHtml(event.icon || "✦")}</div>
        <p class="event-meta">${escapeHtml(event.date || "")} · ${escapeHtml(event.time || "")}</p>
        <h3>${escapeHtml(event.name || "Event")}</h3>
        <p>${escapeHtml(event.description || "")}</p>
      </article>
    `).join("");
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, ch => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[ch]));
  }

  // Load every photo listed in assets/photo/photos.json.
  // GitHub Pages is static, so the manifest explicitly lists photo filenames.
  async function loadSlideshow() {
    const section = byId("gallery-section");
    const image = byId("slideshow-image");
    const counter = byId("slide-counter");
    if (!section || !image || !config.galleryManifest) return;

    try {
      const response = await fetch(config.galleryManifest, { cache: "no-cache" });
      if (!response.ok) throw new Error(`Could not load photo manifest (${response.status})`);
      const manifest = await response.json();
      const photos = Array.isArray(manifest) ? manifest : (manifest.photos || []);
      const validPhotos = photos
        .filter(item => typeof item === "string" && item.trim())
        .map(item => item.startsWith("assets/photo/") ? item : `assets/photo/${item}`);

      if (!validPhotos.length) return;

      section.hidden = false;
      let current = 0;
      let timer;

      function showPhoto(index) {
        current = (index + validPhotos.length) % validPhotos.length;
        image.src = validPhotos[current];
        counter.textContent = `${current + 1} / ${validPhotos.length}`;
      }
      function restartTimer() {
        window.clearInterval(timer);
        if (validPhotos.length > 1) {
          timer = window.setInterval(() => showPhoto(current + 1), 4000);
        }
      }

      byId("previous-photo").addEventListener("click", () => {
        showPhoto(current - 1);
        restartTimer();
      });
      byId("next-photo").addEventListener("click", () => {
        showPhoto(current + 1);
        restartTimer();
      });

      showPhoto(0);
      restartTimer();
    } catch (error) {
      console.warn("Wedding slideshow is not available yet:", error);
    }
  }

  const target = new Date(config.weddingDateTime).getTime();
  function updateCountdown() {
    let remaining = target - Date.now();
    if (!Number.isFinite(target) || remaining < 0) remaining = 0;
    const totalSeconds = Math.floor(remaining / 1000);
    setText("days", Math.floor(totalSeconds / 86400));
    setText("hours", Math.floor((totalSeconds % 86400) / 3600));
    setText("minutes", Math.floor((totalSeconds % 3600) / 60));
    setText("seconds", totalSeconds % 60);
  }

  updateCountdown();
  window.setInterval(updateCountdown, 1000);
  loadSlideshow();
})();
