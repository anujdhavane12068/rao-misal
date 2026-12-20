/* ==========================================================================
   Rao Misal — Table QR Card Preview & High-Res Downloadable PNG Generator
   Uses qrcode-generator (when loaded) with a deterministic vector fallback
   so the preview is always crisp and downloadable even offline.
   ========================================================================== */
(function () {
  "use strict";

  var qrMount = document.getElementById("table-card-qr");
  var downloadBtn = document.getElementById("download-table-qr");
  var printCardBtn = document.getElementById("print-table-qr");

  if (!qrMount) {
    return;
  }

  // Build menu URL dynamically from current deployment origin/path
  function getMenuUrl() {
    try {
      var href = window.location.href.split("#")[0].split("?")[0];
      if (href.indexOf("http") === 0) {
        return href.replace(/index\.html$/i, "") + "menu.html";
      }
    } catch (e) {
      // Fallback below
    }
    return "https://maps.google.com/?q=Rao+Misal+Narhe+Pune";
  }

  var menuUrl = getMenuUrl();

  // Build a real QR matrix via qrcode-generator CDN script if present
  function createQrMatrix(text) {
    if (typeof window.qrcode === "function") {
      try {
        var qr = window.qrcode(0, "M");
        qr.addData(text);
        qr.make();
        var count = qr.getModuleCount();
        var matrix = [];
        for (var r = 0; r < count; r++) {
          var row = [];
          for (var c = 0; c < count; c++) {
            row.push(qr.isDark(r, c));
          }
          matrix.push(row);
        }
        return matrix;
      } catch (e) {
        return null;
      }
    }
    return null;
  }

  // Deterministic visual fallback matrix (with authentic finder patterns)
  // if opened strictly offline without the CDN script loaded.
  function createFallbackMatrix() {
    var size = 25;
    var m = [];
    for (var r = 0; r < size; r++) {
      var row = [];
      for (var c = 0; c < size; c++) {
        row.push(false);
      }
      m.push(row);
    }

    function drawFinder(ox, oy) {
      for (var y = 0; y < 7; y++) {
        for (var x = 0; x < 7; x++) {
          var isBorder = y === 0 || y === 6 || x === 0 || x === 6;
          var isCenter = y >= 2 && y <= 4 && x >= 2 && x <= 4;
          m[oy + y][ox + x] = isBorder || isCenter;
        }
      }
    }

    drawFinder(0, 0);
    drawFinder(size - 7, 0);
    drawFinder(0, size - 7);

    var seed = 411041;
    function nextRand() {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    }

    for (var ry = 0; ry < size; ry++) {
      for (var cx = 0; cx < size; cx++) {
        var inTL = ry < 8 && cx < 8;
        var inTR = ry < 8 && cx >= size - 8;
        var inBL = ry >= size - 8 && cx < 8;
        if (inTL || inTR || inBL) continue;
        if (ry === 6 || cx === 6) {
          m[ry][cx] = (ry + cx) % 2 === 0;
        } else {
          m[ry][cx] = nextRand() > 0.48;
        }
      }
    }
    return m;
  }

  var isRealQr = false;
  function getMatrix() {
    var real = createQrMatrix(menuUrl);
    if (real) {
      isRealQr = true;
      return real;
    }
    isRealQr = false;
    return createFallbackMatrix();
  }

  function renderPreviewSvg(matrix) {
    var count = matrix.length;
    var pad = 2;
    var viewSize = count + pad * 2;
    var paths = [];
    for (var r = 0; r < count; r++) {
      for (var c = 0; c < count; c++) {
        if (matrix[r][c]) {
          paths.push("M" + (c + pad) + " " + (r + pad) + "h1v1h-1z");
        }
      }
    }
    qrMount.innerHTML =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' +
      viewSize +
      " " +
      viewSize +
      '" role="img" aria-label="QR code to open Rao Misal digital menu" shape-rendering="crispEdges">' +
      '<rect width="' +
      viewSize +
      '" height="' +
      viewSize +
      '" fill="#FAF8F4"/>' +
      '<path d="' +
      paths.join("") +
      '" fill="#142A1D"/>' +
      "</svg>";
  }

  // Generate high-res printable dark forest table card PNG
  function drawRoundedRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function downloadTableCardPng(matrix) {
    var width = 900;
    var height = 1260;
    var canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    var ctx = canvas.getContext("2d");

    // Deep forest gradient background
    var bg = ctx.createLinearGradient(0, 0, width, height);
    bg.addColorStop(0, "#1E3D2A");
    bg.addColorStop(1, "#142A1D");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);

    // Outer brass hairline frame
    ctx.strokeStyle = "rgba(228, 178, 88, 0.58)";
    ctx.lineWidth = 4;
    drawRoundedRect(ctx, 42, 42, width - 84, height - 84, 28);
    ctx.stroke();

    // Inner subtle frame
    ctx.strokeStyle = "rgba(228, 178, 88, 0.28)";
    ctx.lineWidth = 2;
    drawRoundedRect(ctx, 64, 64, width - 128, height - 128, 20);
    ctx.stroke();

    // Eyebrow
    ctx.fillStyle = "#E4B258";
    ctx.textAlign = "center";
    ctx.font = '600 22px "DM Sans", -apple-system, sans-serif';
    ctx.fillText("NARHE  \u00b7  PUNE  \u00b7  PURE VEG", width / 2, 168);

    // Brand Title
    ctx.fillStyle = "#FAF8F4";
    ctx.font = '600 88px "Cormorant Garamond", Georgia, serif';
    ctx.fillText("Rao Misal", width / 2, 268);

    // Marathi subtitle
    ctx.fillStyle = "rgba(250, 248, 244, 0.78)";
    ctx.font = '500 32px "DM Sans", "Noto Sans Devanagari", sans-serif';
    ctx.fillText("\u0930\u093e\u0935 \u092e\u093f\u0938\u0933", width / 2, 322);

    // Divider line
    ctx.strokeStyle = "rgba(228, 178, 88, 0.45)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(width / 2 - 90, 362);
    ctx.lineTo(width / 2 + 90, 362);
    ctx.stroke();

    // White QR container
    var qrCardSize = 460;
    var qrCardX = (width - qrCardSize) / 2;
    var qrCardY = 416;
    ctx.fillStyle = "#FAF8F4";
    drawRoundedRect(ctx, qrCardX, qrCardY, qrCardSize, qrCardSize, 26);
    ctx.fill();

    // Draw QR modules
    var count = matrix.length;
    var qrMargin = 38;
    var cell = (qrCardSize - qrMargin * 2) / count;
    ctx.fillStyle = "#142A1D";
    for (var r = 0; r < count; r++) {
      for (var c = 0; c < count; c++) {
        if (matrix[r][c]) {
          ctx.fillRect(
            Math.floor(qrCardX + qrMargin + c * cell),
            Math.floor(qrCardY + qrMargin + r * cell),
            Math.ceil(cell),
            Math.ceil(cell)
          );
        }
      }
    }

    // Call to action text
    ctx.fillStyle = "#E4B258";
    ctx.font = 'italic 600 42px "Cormorant Garamond", Georgia, serif';
    ctx.fillText("Scan to view our full menu", width / 2, 956);

    ctx.fillStyle = "rgba(250, 248, 244, 0.86)";
    ctx.font = '400 24px "DM Sans", -apple-system, sans-serif';
    ctx.fillText("Misal Thalis  \u00b7  Bhel  \u00b7  Pav Bhaji  \u00b7  Beverages", width / 2, 1006);

    // House Rules footer pill
    ctx.fillStyle = "rgba(181, 77, 40, 0.25)";
    ctx.strokeStyle = "rgba(228, 178, 88, 0.36)";
    ctx.lineWidth = 1.5;
    drawRoundedRect(ctx, 130, 1054, width - 260, 88, 14);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#FAF8F4";
    ctx.font = '500 21px "DM Sans", -apple-system, sans-serif';
    ctx.fillText("Parcel Charges: \u20b930  |  Single thali sharing: +\u20b950", width / 2, 1094);
    ctx.fillStyle = "rgba(250, 248, 244, 0.72)";
    ctx.font = '400 18px "DM Sans", -apple-system, sans-serif';
    ctx.fillText("Daily 9:00 AM \u2013 8:00 PM  \u00b7  Narhe, Pune 411041", width / 2, 1126);

    var link = document.createElement("a");
    link.download = "Rao-Misal-Table-QR.png";
    link.href = canvas.toDataURL("image/png");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    if (window.showRaoToast) {
      window.showRaoToast(
        isRealQr
          ? "Downloaded printable Rao-Misal-Table-QR.png"
          : "Downloaded table card preview (host online for live scan URL)"
      );
    }
  }

  var activeMatrix = getMatrix();
  renderPreviewSvg(activeMatrix);

  if (downloadBtn) {
    downloadBtn.addEventListener("click", function (e) {
      e.preventDefault();
      activeMatrix = getMatrix();
      downloadTableCardPng(activeMatrix);
    });
  }

  if (printCardBtn) {
    printCardBtn.addEventListener("click", function (e) {
      e.preventDefault();
      activeMatrix = getMatrix();
      downloadTableCardPng(activeMatrix);
    });
  }
})();
