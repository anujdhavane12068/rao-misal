/* ==========================================================================
   Rao Misal — Interactive Leaflet Map (Narhe, Pune, Maharashtra)
   ========================================================================== */
(function () {
  "use strict";

  var mapEl = document.getElementById("rao-map");
  if (!mapEl) {
    return;
  }

  // Coordinates: Narhe / Bhumkar Wasti area, Pune, Maharashtra 411041
  var LAT = 18.4475;
  var LNG = 73.8232;
  var DIRECTIONS_URL =
    "https://www.google.com/maps/search/?api=1&query=Rao+Misal+Narhe+Pune+Maharashtra+411041";

  function showFallback() {
    mapEl.innerHTML =
      '<div class="map-fallback">' +
      '<div class="rao-pin-inner" style="margin-bottom: 18px;"><span>R</span></div>' +
      '<h3 style="font-size: 26px; margin-bottom: 6px;">Rao Misal, Narhe</h3>' +
      '<p style="max-width: 30ch; color: #545C54; font-size: 14px; margin-bottom: 14px;">' +
      "Bhumkar Wasti, Near Selfie Point, Narhe, Pune 411041</p>" +
      '<a class="btn btn-forest btn-sm" href="' +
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
      "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png",
      {
        maxZoom: 19,
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
      }
    ).addTo(map);

    var raoIcon = window.L.divIcon({
      className: "rao-pin",
      html: '<div class="rao-pin-inner"><span>R</span></div>',
      iconSize: [34, 34],
      iconAnchor: [17, 34],
      popupAnchor: [0, -34]
    });

    var popupHtml =
      '<div style="font-family: DM Sans, sans-serif; min-width: 190px; padding: 2px 0;">' +
      '<div style="font-family: Cormorant Garamond, Georgia, serif; font-size: 20px; font-weight: 700; color: #142A1D; line-height: 1.15;">Rao Misal <span style="font-family: DM Sans, sans-serif; font-size: 12px; color: #B54D28; font-weight: 600;">राव मिसळ</span></div>' +
      '<div style="font-size: 12.5px; color: #545C54; margin: 4px 0 8px; line-height: 1.4;">Near Selfie Point, Bhumkar Wasti<br>Narhe, Pune 411041</div>' +
      '<div style="font-size: 12px; color: #1E3D2A; font-weight: 500; margin-bottom: 8px;">Daily: 9:00 AM \u2013 8:00 PM &middot; Pure Veg</div>' +
      '<a href="' +
      DIRECTIONS_URL +
      '" target="_blank" rel="noopener noreferrer" style="display: inline-block; font-size: 12.5px; font-weight: 600; color: #B54D28; text-decoration: underline;">Get Directions &rarr;</a>' +
      "</div>";

    window.L.marker([LAT, LNG], { icon: raoIcon })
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
