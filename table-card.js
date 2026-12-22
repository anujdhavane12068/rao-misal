/* ==========================================================================
   Rav Misal (राव मिसळ) — Table QR Card Preview & High-Res Downloadable PNG
   Preserves existing live URL / QR menu destination behavior.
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
    return "https://rao-misal.pages.dev/menu";
  }

  var menuUrl = getMenuUrl();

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
      '" role="img" aria-label="QR code to open Rav Misal digital menu" shape-rendering="crispEdges">' +
      '<rect width="' +
      viewSize +
      '" height="' +
      viewSize +
      '" fill="#FAF4EC"/>' +
      '<path d="' +
      paths.join("") +
      '" fill="#3B1508"/>' +
      "</svg>";
  }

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
    var height = 1280;
    var canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    var ctx = canvas.getContext("2d");

    // Deep roasted maroon-brown gradient echoing original thali photo
    var bg = ctx.createLinearGradient(0, 0, width, height);
    bg.addColorStop(0, "#551D0A");
    bg.addColorStop(1, "#3B1508");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);

    // Outer saffron hairline frame
    ctx.strokeStyle = "rgba(242, 177, 52, 0.75)";
    ctx.lineWidth = 4;
    drawRoundedRect(ctx, 42, 42, width - 84, height - 84, 28);
    ctx.stroke();

    // Inner subtle frame
    ctx.strokeStyle = "rgba(242, 177, 52, 0.34)";
    ctx.lineWidth = 2;
    drawRoundedRect(ctx, 64, 64, width - 128, height - 128, 20);
    ctx.stroke();

    // Eyebrow
    ctx.fillStyle = "#F2B134";
    ctx.textAlign = "center";
    ctx.font = '600 22px "DM Sans", -apple-system, sans-serif';
    ctx.fillText("NARHE  \u00b7  PUNE  \u00b7  PURE VEG", width / 2, 138);

    // Crisp yellow/saffron Marathi wordmark badge echoing original logo
    var badgeW = 248;
    var badgeH = 74;
    var badgeX = (width - badgeW) / 2;
    var badgeY = 172;
    ctx.fillStyle = "#F2B134";
    drawRoundedRect(ctx, badgeX - 6, badgeY - 6, badgeW + 12, badgeH + 12, 16);
    ctx.fill();
    ctx.fillStyle = "#F8C935";
    drawRoundedRect(ctx, badgeX, badgeY, badgeW, badgeH, 12);
    ctx.fill();
    ctx.strokeStyle = "#3B1508";
    ctx.lineWidth = 4;
    drawRoundedRect(ctx, badgeX, badgeY, badgeW, badgeH, 12);
    ctx.stroke();

    ctx.fillStyle = "#9E1F0C";
    ctx.font = '700 40px "Noto Sans Devanagari", "DM Sans", sans-serif';
    ctx.fillText("\u0930\u093e\u0935 \u092e\u093f\u0938\u0933", width / 2, badgeY + 51);

    // Brand Title
    ctx.fillStyle = "#FAF4EC";
    ctx.font = '600 84px "Cormorant Garamond", Georgia, serif';
    ctx.fillText("Rav Misal", width / 2, 336);

    // Authentic tagline
    ctx.fillStyle = "rgba(250, 244, 236, 0.80)";
    ctx.font = '500 24px "Noto Sans Devanagari", "DM Sans", sans-serif';
    ctx.fillText("\u0907\u0925\u0947 \u092b\u0915\u094d\u0924 \u091a\u0935 \u092c\u094b\u0932\u0924\u0947", width / 2, 380);

    // White QR container
    var qrCardSize = 460;
    var qrCardX = (width - qrCardSize) / 2;
    var qrCardY = 424;
    ctx.fillStyle = "#FAF4EC";
    drawRoundedRect(ctx, qrCardX, qrCardY, qrCardSize, qrCardSize, 26);
    ctx.fill();

    // Draw QR modules in deep roasted brown
    var count = matrix.length;
    var qrMargin = 38;
    var cell = (qrCardSize - qrMargin * 2) / count;
    ctx.fillStyle = "#3B1508";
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
    ctx.fillStyle = "#F2B134";
    ctx.font = 'italic 600 42px "Cormorant Garamond", Georgia, serif';
    ctx.fillText("Scan to view our full menu", width / 2, 964);

    ctx.fillStyle = "rgba(250, 244, 236, 0.86)";
    ctx.font = '400 24px "DM Sans", -apple-system, sans-serif';
    ctx.fillText("Misal Thalis  \u00b7  Bhel  \u00b7  Pav Bhaji  \u00b7  Beverages", width / 2, 1014);

    // House Rules footer pill
    ctx.fillStyle = "rgba(184, 71, 0, 0.34)";
    ctx.strokeStyle = "rgba(242, 177, 52, 0.45)";
    ctx.lineWidth = 1.5;
    drawRoundedRect(ctx, 126, 1064, width - 252, 96, 14);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#FAF4EC";
    ctx.font = '600 21px "DM Sans", -apple-system, sans-serif';
    ctx.fillText("Parcel Charges: \u20b930  |  Single thali sharing: +\u20b950", width / 2, 1106);
    ctx.fillStyle = "rgba(250, 244, 236, 0.78)";
    ctx.font = '400 18px "DM Sans", -apple-system, sans-serif';
    ctx.fillText("Daily 9:00 AM \u2013 8:00 PM  \u00b7  Narhe, Pune 411041", width / 2, 1138);

    var link = document.createElement("a");
    link.download = "Rav-Misal-Table-QR.png";
    link.href = canvas.toDataURL("image/png");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    if (window.showRavToast) {
      window.showRavToast(
        isRealQr
          ? "Downloaded printable Rav-Misal-Table-QR.png"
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
