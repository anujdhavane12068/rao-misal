/* ==========================================================================
   Rao Misal (राव मिसळ) — Complete Searchable & Filterable Digital Menu
   ========================================================================== */
(function () {
  "use strict";

  var CATEGORIES = [
    { id: "all", label: "All", mr: "" },
    { id: "misal", label: "Misal", mr: "मिसळ" },
    { id: "bhel", label: "Bhel", mr: "भेळ" },
    { id: "snacks", label: "Snacks & Mains", mr: "नाश्ता व मुख्य पदार्थ" },
    { id: "beverages", label: "Beverages", mr: "पेय" },
    { id: "extras", label: "Extras & Sides", mr: "इतर पदार्थ" }
  ];

  var MENU_ITEMS = [
    // Misal (मिसळ)
    {
      id: "rao-special-misal-thali",
      category: "misal",
      name: "Rao Special Misal Thali",
      mr: "राव स्पेशल मिसळ थाळी",
      price: 130,
      desc: "2 Farsan Vati, Rassa Badli, Butter Pavjodi, Taak, Dahi, Papad, Salad, Kanda Vati, Sweet Dish.",
      badge: "House Special",
      featured: true,
      image: "images/special-misal.webp"
    },
    {
      id: "dahi-misal-thali",
      category: "misal",
      name: "Dahi Misal Thali",
      mr: "दही मिसळ थाळी",
      price: 100,
      desc: "Farsan, Rassa Badli, Pavjodi, Dahi, Salad, Kanda Vati.",
      badge: "",
      featured: false,
      image: "images/dahi-misal.webp"
    },
    {
      id: "sadhi-misal-thali",
      category: "misal",
      name: "Sadhi Misal Thali",
      mr: "साधी मिसळ थाळी",
      price: 90,
      desc: "Farsan, Rassa Badli, Pavjodi, Kanda Vati.",
      badge: "Classic",
      featured: false,
      image: "images/sadhi-misal.webp"
    },

    // Bhel (भेळ)
    {
      id: "rao-special-cut-bhel",
      category: "bhel",
      name: "Rao Special Cut Bhel",
      mr: "राव स्पे. कट भेळ",
      price: 70,
      desc: "Crisp farsan and puffed rice tossed with spicy misal rassa, onion, and fresh garnish.",
      badge: "Popular",
      featured: true,
      image: "images/cut-bhel.webp"
    },
    {
      id: "matki-bhel",
      category: "bhel",
      name: "Matki Bhel",
      mr: "मटकी भेळ",
      price: 70,
      desc: "Sprouted matki tossed with crunchy farsan, puffed rice, onion, lime, and house spices.",
      badge: "",
      featured: false,
      image: "images/matki-bhel.webp"
    },
    {
      id: "rao-special-oli-bhel",
      category: "bhel",
      name: "Rao Special Oli Bhel",
      mr: "राव स्पे. ओली भेळ",
      price: 70,
      desc: "Wet-style bhel layered with tangy chutneys, fresh onion, tomato, coriander, and sev.",
      badge: "",
      featured: false,
      image: "images/oli-bhel.webp"
    },

    // Snacks & Mains
    {
      id: "pav-bhaji",
      category: "snacks",
      name: "Pav Bhaji",
      mr: "पाव भाजी",
      price: 100,
      desc: "Rich, spiced buttered vegetable mash served hot with toasted pav, onion, and lemon.",
      badge: "Crowd Favorite",
      featured: true,
      image: "images/pav-bhaji.webp"
    },
    {
      id: "pohe",
      category: "snacks",
      name: "Pohe",
      mr: "पोहे",
      price: 30,
      desc: "Classic Puneri kanda pohe finished with peanuts, coriander, and fresh lemon.",
      badge: "",
      featured: false,
      image: "images/pohe.webp"
    },

    // Beverages (पेय)
    {
      id: "tea",
      category: "beverages",
      name: "Tea",
      mr: "चहा",
      price: 15,
      desc: "Freshly brewed aromatic milk tea.",
      badge: "",
      featured: false,
      image: "images/tea.webp"
    },
    {
      id: "hot-coffee",
      category: "beverages",
      name: "Hot Coffee",
      mr: "हॉट कॉफी",
      price: 30,
      desc: "Smooth, frothy hot coffee.",
      badge: "",
      featured: false,
      image: "images/hot-coffee.webp"
    },
    {
      id: "black-coffee",
      category: "beverages",
      name: "Black Coffee",
      mr: "ब्लॅक कॉफी",
      price: 20,
      desc: "Strong, freshly brewed black coffee.",
      badge: "",
      featured: false,
      image: "images/black-coffee.webp"
    },
    {
      id: "lemon-tea",
      category: "beverages",
      name: "Lemon Tea",
      mr: "लेमन टी",
      price: 20,
      desc: "Warm, zesty spiced lemon tea.",
      badge: "",
      featured: false,
      image: "images/lemon-tea.webp"
    },
    {
      id: "cold-coffee",
      category: "beverages",
      name: "Cold Coffee",
      mr: "कोल्ड कॉफी",
      price: 45,
      desc: "Chilled creamy blended coffee.",
      badge: "",
      featured: false,
      image: "images/cold-coffee.webp"
    },
    {
      id: "crush-cold-coffee",
      category: "beverages",
      name: "Crush Cold Coffee",
      mr: "क्रश कोल्ड कॉफी",
      price: 60,
      desc: "Thick, indulgent cold coffee topped with rich cocoa crush.",
      badge: "",
      featured: false,
      image: "images/crush-cold-coffee.webp"
    },
    {
      id: "masala-taak",
      category: "beverages",
      name: "Masala Taak",
      mr: "मसाला ताक",
      price: 20,
      desc: "Cooling spiced buttermilk — the ideal pairing with fiery misal.",
      badge: "Pairs with Misal",
      featured: false,
      image: "images/masala-taak.webp"
    },

    // Extras & Sides (इतर पदार्थ)
    {
      id: "pavjodi",
      category: "extras",
      name: "Pavjodi",
      mr: "पावजोडी",
      price: 12,
      desc: "Pair of soft, fresh ladi pav.",
      badge: "",
      featured: false,
      image: "images/pavjodi.webp"
    },
    {
      id: "butter-pavjodi",
      category: "extras",
      name: "Butter Pavjodi",
      mr: "बटर पावजोडी",
      price: 20,
      desc: "Pair of ladi pav toasted golden in butter.",
      badge: "",
      featured: false,
      image: "images/butter-pavjodi.webp"
    },
    {
      id: "farsan-vati",
      category: "extras",
      name: "Farsan Vati",
      mr: "फरसाण वाटी",
      price: 20,
      desc: "Extra bowl of crunchy house farsan mix.",
      badge: "",
      featured: false,
      image: "images/farsan-vati.webp"
    },
    {
      id: "rassa-vati",
      category: "extras",
      name: "Rassa Vati",
      mr: "रस्सा वाटी",
      price: 20,
      desc: "Extra bowl of spicy Kolhapuri-style misal rassa.",
      badge: "",
      featured: false,
      image: "images/rassa-vati.webp"
    },
    {
      id: "rassa-badli",
      category: "extras",
      name: "Rassa Badli",
      mr: "रस्सा बादली",
      price: 40,
      desc: "Generous tabletop pitcher of piping-hot misal rassa.",
      badge: "",
      featured: false,
      image: "images/rassa-badli.webp"
    }
  ];

  // Expose data for inspection/reuse
  window.RAO_MENU_DATA = { categories: CATEGORIES, items: MENU_ITEMS };

  var pillsContainer = document.getElementById("category-pills");
  var menuContainer = document.getElementById("menu-sections");
  var searchInput = document.getElementById("menu-search");
  var searchClear = document.getElementById("menu-search-clear");
  var resultCount = document.getElementById("menu-result-count");
  var printBtn = document.getElementById("print-menu-btn");

  if (!pillsContainer || !menuContainer) {
    return;
  }

  var state = {
    category: "all",
    query: ""
  };

  // Support deep linking via ?cat=misal (case-insensitive)
  var params = new URLSearchParams(window.location.search);
  var requestedCat = (params.get("cat") || "").toLowerCase().trim();
  if (requestedCat) {
    var matchedCat = CATEGORIES.find(function (c) {
      return (
        c.id === requestedCat ||
        c.label.toLowerCase() === requestedCat ||
        c.label.toLowerCase().indexOf(requestedCat) !== -1
      );
    });
    if (matchedCat) {
      state.category = matchedCat.id;
    }
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function categoryItemCount(catId) {
    if (catId === "all") return MENU_ITEMS.length;
    return MENU_ITEMS.filter(function (i) {
      return i.category === catId;
    }).length;
  }

  function renderPills() {
    pillsContainer.innerHTML = CATEGORIES.map(function (cat) {
      var active = state.category === cat.id;
      return (
        '<button type="button" class="filter-pill' +
        (active ? " is-active" : "") +
        '" data-category="' +
        escapeHtml(cat.id) +
        '" aria-pressed="' +
        String(active) +
        '">' +
        "<span>" +
        escapeHtml(cat.label) +
        "</span>" +
        '<span class="filter-pill-count">' +
        categoryItemCount(cat.id) +
        "</span>" +
        "</button>"
      );
    }).join("");

    pillsContainer.querySelectorAll(".filter-pill").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.category = btn.getAttribute("data-category") || "all";
        renderPills();
        renderMenu();
      });
    });
  }

  function matchesQuery(item, q) {
    if (!q) return true;
    var catObj = CATEGORIES.find(function (c) {
      return c.id === item.category;
    });
    var haystack = [
      item.name,
      item.mr,
      item.desc,
      item.badge,
      catObj ? catObj.label : "",
      catObj ? catObj.mr : ""
    ]
      .join(" ")
      .toLowerCase();
    return haystack.indexOf(q) !== -1;
  }

  function renderMenu() {
    var q = state.query.trim().toLowerCase();
    var filtered = MENU_ITEMS.filter(function (item) {
      var inCat = state.category === "all" || item.category === state.category;
      return inCat && matchesQuery(item, q);
    });

    if (resultCount) {
      resultCount.textContent =
        filtered.length === MENU_ITEMS.length
          ? filtered.length + " items"
          : filtered.length + " of " + MENU_ITEMS.length + " items";
    }

    if (searchClear) {
      searchClear.classList.toggle("is-visible", q.length > 0);
    }

    if (filtered.length === 0) {
      menuContainer.innerHTML =
        '<div class="menu-empty">' +
        "<h3>No dishes found</h3>" +
        "<p>We couldn\u2019t find anything matching \u201c" +
        escapeHtml(state.query.trim()) +
        "\u201d. Try searching for misal, bhel, coffee, or pav.</p>" +
        '<button type="button" class="btn btn-forest btn-sm" id="reset-menu-filters">Reset filters</button>' +
        "</div>";
      var resetBtn = document.getElementById("reset-menu-filters");
      if (resetBtn) {
        resetBtn.addEventListener("click", function () {
          state.category = "all";
          state.query = "";
          if (searchInput) searchInput.value = "";
          renderPills();
          renderMenu();
          if (searchInput) searchInput.focus();
        });
      }
      return;
    }

    var groups = CATEGORIES.filter(function (c) {
      return c.id !== "all";
    })
      .map(function (cat) {
        return {
          category: cat,
          items: filtered.filter(function (item) {
            return item.category === cat.id;
          })
        };
      })
      .filter(function (group) {
        return group.items.length > 0;
      });

    menuContainer.innerHTML = groups
      .map(function (group) {
        var cat = group.category;
        var mrHtml = cat.mr
          ? '<span class="menu-category-mr" lang="mr">' +
            escapeHtml(cat.mr) +
            "</span>"
          : "";
        var cardsHtml = group.items
          .map(function (item) {
            var badgeHtml = item.badge
              ? '<span class="menu-item-badge">' +
                escapeHtml(item.badge) +
                "</span>"
              : "";
            var descHtml = item.desc
              ? '<p class="menu-item-desc">' + escapeHtml(item.desc) + "</p>"
              : "";
            var thumbHtml = item.image
              ? '<button type="button" class="menu-item-thumb" data-preview-id="' +
                escapeHtml(item.id) +
                '" aria-label="View larger photo of ' +
                escapeHtml(item.name) +
                '">' +
                '<img src="' +
                escapeHtml(item.image) +
                '" alt="' +
                escapeHtml(item.name) +
                '" width="480" height="360" loading="lazy" />' +
                "</button>"
              : "";
            return (
              '<article class="menu-item' +
              (item.featured ? " menu-item--featured" : "") +
              '">' +
              thumbHtml +
              '<div class="menu-item-content">' +
              '<div class="menu-item-body">' +
              '<div class="menu-item-title-line">' +
              '<span class="veg-mark" aria-label="Pure vegetarian" title="Pure Veg"></span>' +
              '<h3 class="menu-item-name">' +
              escapeHtml(item.name) +
              "</h3>" +
              badgeHtml +
              "</div>" +
              '<p class="menu-item-marathi" lang="mr">' +
              escapeHtml(item.mr) +
              "</p>" +
              descHtml +
              "</div>" +
              '<div class="menu-item-price" aria-label="' +
              item.price +
              ' rupees">\u20b9' +
              item.price +
              "</div>" +
              "</div>" +
              "</article>"
            );
          })
          .join("");

        return (
          '<section class="menu-category" id="cat-' +
          escapeHtml(cat.id) +
          '" aria-labelledby="heading-' +
          escapeHtml(cat.id) +
          '">' +
          '<div class="menu-category-head">' +
          '<h2 class="menu-category-title" id="heading-' +
          escapeHtml(cat.id) +
          '">' +
          "<span>" +
          escapeHtml(cat.label) +
          "</span>" +
          mrHtml +
          "</h2>" +
          '<span class="menu-category-count">' +
          group.items.length +
          (group.items.length === 1 ? " item" : " items") +
          "</span>" +
          "</div>" +
          '<div class="menu-grid">' +
          cardsHtml +
          "</div>" +
          "</section>"
        );
      })
      .join("");
  }

  if (searchInput) {
    searchInput.addEventListener("input", function () {
      state.query = searchInput.value;
      renderMenu();
    });
  }

  if (searchClear) {
    searchClear.addEventListener("click", function () {
      state.query = "";
      if (searchInput) {
        searchInput.value = "";
        searchInput.focus();
      }
      renderMenu();
    });
  }

  // Quick "/" keyboard shortcut to focus search
  document.addEventListener("keydown", function (e) {
    if (
      e.key === "/" &&
      searchInput &&
      document.activeElement !== searchInput &&
      !e.metaKey &&
      !e.ctrlKey &&
      !e.altKey
    ) {
      var tag = (document.activeElement && document.activeElement.tagName) || "";
      if (tag !== "INPUT" && tag !== "TEXTAREA") {
        e.preventDefault();
        searchInput.focus();
      }
    }
  });

  // Print full menu (temporarily ensure all categories render for print)
  if (printBtn) {
    printBtn.addEventListener("click", function () {
      var prevCat = state.category;
      var prevQuery = state.query;
      var hadFilter = prevCat !== "all" || prevQuery.trim() !== "";
      if (hadFilter) {
        state.category = "all";
        state.query = "";
        renderPills();
        renderMenu();
      }
      window.setTimeout(function () {
        window.print();
        if (hadFilter) {
          state.category = prevCat;
          state.query = prevQuery;
          if (searchInput) searchInput.value = prevQuery;
          renderPills();
          renderMenu();
        }
      }, 60);
    });
  }

  // Dish photo lightbox preview
  var lightbox = document.getElementById("dish-lightbox");
  var lbImg = document.getElementById("lightbox-img");
  var lbTitle = document.getElementById("lightbox-title");
  var lbPrice = document.getElementById("lightbox-price");
  var lbMr = document.getElementById("lightbox-mr");
  var lbDesc = document.getElementById("lightbox-desc");
  var lbClose = document.getElementById("lightbox-close");
  var lastTrigger = null;

  function openLightbox(itemId, triggerEl) {
    if (!lightbox) return;
    var item = MENU_ITEMS.find(function (m) {
      return m.id === itemId;
    });
    if (!item || !item.image) return;
    lastTrigger = triggerEl || null;
    lbImg.src = item.image;
    lbImg.alt = item.name;
    lbTitle.textContent = item.name;
    lbPrice.textContent = "\u20b9" + item.price;
    lbMr.textContent = item.mr;
    lbDesc.textContent = item.desc;
    lightbox.hidden = false;
    lightbox.classList.add("is-open");
    if (lbClose) lbClose.focus();
  }

  function closeLightbox() {
    if (!lightbox || !lightbox.classList.contains("is-open")) return;
    lightbox.classList.remove("is-open");
    lightbox.hidden = true;
    if (lastTrigger) {
      lastTrigger.focus();
      lastTrigger = null;
    }
  }

  menuContainer.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-preview-id]");
    if (btn) {
      openLightbox(btn.getAttribute("data-preview-id"), btn);
    }
  });

  if (lbClose) {
    lbClose.addEventListener("click", closeLightbox);
  }
  if (lightbox) {
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeLightbox();
    }
  });

  renderPills();
  renderMenu();
})();
