/* ==========================================================================
   Rav Misal (राव मिसळ) — Interactive Leaflet Map (Narhe, Pune, Maharashtra)
   ========================================================================== */
(function () {
  "use strict";

  var mapEl = document.getElementById("rav-map");
  if (!mapEl) {
    return;
  }

  // Coordinates: Narhe / Bhumkar Wasti area, Pune, Maharashtra 411041
  var LAT = 18.4475;
  var LNG = 73.8232;
  var DIRECTIONS_URL =
    "https://www.google.com/maps/search/?api=1&query=Rav+Misal+Narhe+Pune+Maharashtra+411041";

  function showFallback() {
    mapEl.innerHTML =
      '<div class="map-fallback">' +
      '<div class="rav-pin-inner" style="margin-bottom: 18px;"><span>राव</span></div>' +
      '<h3 style="font-size: 26px; margin-bottom: 6px; color: #3B1508;">Rav Misal, Narhe</h3>' +
      '<p style="max-width: 30ch; color: #614132; font-size: 14px; margin-bottom: 14px;">' +
      "Bhumkar Wasti, Near Selfie Point, Narhe, Pune 411041</p>" +
      '<a class="btn btn-orange btn-sm" href="' +
      DIRECTIONS_URL +
      '" target="_blank" rel="noopener noreferrer">Open Google Maps</a>' +
      "</div>";
  }

  if (typeof window.L === "undefined") {
    showFallback();
    return;
  }

  try {
    var map = window.L.map(mapEl, {
      center: [LAT, LNG],
      zoom: 15,
      scrollWheelZoom: false,
      zoomControl: true
    });

    window.L.tileLayer(
      "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
      {
        maxZoom: 19,
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      }
    ).addTo(map);

    var ravIcon = window.L.divIcon({
      className: "rav-pin",
      html: '<div class="rav-pin-inner"><span>राव</span></div>',
      iconSize: [36, 36],
      iconAnchor: [18, 36],
      popupAnchor: [0, -36]
    });

    var popupHtml =
      '<div style="font-family: DM Sans, sans-serif; min-width: 196px; padding: 2px 0;">' +
      '<div style="font-family: Cormorant Garamond, Georgia, serif; font-size: 21px; font-weight: 700; color: #3B1508; line-height: 1.15;">Rav Misal <span style="font-family: Noto Sans Devanagari, DM Sans, sans-serif; font-size: 12.5px; color: #B84700; font-weight: 700;">राव मिसळ</span></div>' +
      '<div style="font-size: 12.5px; color: #614132; margin: 4px 0 8px; line-height: 1.4;">Near Selfie Point, Bhumkar Wasti<br>Narhe, Pune 411041</div>' +
      '<div style="font-size: 12px; color: #551D0A; font-weight: 600; margin-bottom: 8px;">Daily: 9:00 AM \u2013 8:00 PM &middot; Pure Veg</div>' +
      '<a href="' +
      DIRECTIONS_URL +
      '" target="_blank" rel="noopener noreferrer" style="display: inline-block; font-size: 12.5px; font-weight: 700; color: #B84700; text-decoration: underline;">Get Directions &rarr;</a>' +
      "</div>";

    window.L.marker([LAT, LNG], { icon: ravIcon })
      .addTo(map)
      .bindPopup(popupHtml)
      .openPopup();

    // Ensure tiles size correctly after fonts/layout settle
    window.setTimeout(function () {
      map.invalidateSize();
    }, 250);
  } catch (err) {
    showFallback();
  }
})();
