(function () {
  var places = Array.isArray(window.RITA_PLACES) ? window.RITA_PLACES : [];

  var state = {
    search: "",
    type: "all",
    cuisine: "all",
    area: "all"
  };

  var typeLabels = [
    { label: "All", value: "all" },
    { label: "Top Picks", value: "top-picks" },
    { label: "Restaurants", value: "restaurant" },
    { label: "Cafés", value: "cafe" },
    { label: "Bakeries", value: "bakery" },
    { label: "Desserts", value: "dessert" },
    { label: "Bars", value: "bar" },
    { label: "Other", value: "other" }
  ];

  var cuisineFilterValues = [
    "Chinese",
    "Japanese",
    "Korean",
    "Southeast Asian",
    "Western"
  ];

  var elements = {
    totalPlaces: document.getElementById("totalPlaces"),
    categoryCount: document.getElementById("categoryCount"),
    topPickCount: document.getElementById("topPickCount"),
    searchInput: document.getElementById("searchInput"),
    resultCount: document.getElementById("resultCount"),
    typeFilters: document.getElementById("typeFilters"),
    cuisineFilters: document.getElementById("cuisineFilters"),
    areaFilters: document.getElementById("areaFilters"),
    topPickRail: document.getElementById("topPickRail"),
    placeGrid: document.getElementById("placeGrid"),
    emptyState: document.getElementById("emptyState")
  };

  function uniqueValues(key) {
    var seen = {};
    return places
      .map(function (place) {
        return normalizeText(place[key]);
      })
      .filter(function (value) {
        if (!value || seen[value]) {
          return false;
        }
        seen[value] = true;
        return true;
      })
      .sort(function (a, b) {
        return a.localeCompare(b);
      });
  }

  function areasByCount() {
    var counts = {};

    places.forEach(function (place) {
      var area = normalizeText(place.area);
      if (area) {
        counts[area] = (counts[area] || 0) + 1;
      }
    });

    return Object.keys(counts).sort(function (a, b) {
      return counts[b] - counts[a] || a.localeCompare(b);
    });
  }

  function normalizeText(value) {
    return value === null || value === undefined ? "" : String(value).trim();
  }

  function formatType(type) {
    var labels = {
      restaurant: "Restaurant",
      cafe: "Café",
      bakery: "Bakery",
      dessert: "Dessert",
      bar: "Bar",
      other: "Other"
    };
    return labels[type] || "Other";
  }

  function formatCuisine(cuisine) {
    return normalizeText(cuisine).toLowerCase() === "cafe" ? "Café" : normalizeText(cuisine);
  }

  function formatMeta(place) {
    var type = formatType(place.type);
    var cuisine = formatCuisine(place.cuisine);

    if (!cuisine || type.toLowerCase() === cuisine.toLowerCase()) {
      return type;
    }

    return type + " / " + cuisine;
  }

  function formatRating(place) {
    if (place.rating === null || place.rating === undefined || place.rating === "") {
      return "";
    }

    var count = place.ratingCount ? " (" + Number(place.ratingCount).toLocaleString() + ")" : "";
    return Number(place.rating).toFixed(1).replace(".0", "") + count;
  }

  function makeButton(label, value, group, activeValue) {
    var button = document.createElement("button");
    button.className = "chip" + (value === activeValue ? " is-active" : "");
    button.type = "button";
    button.textContent = label;
    button.setAttribute("aria-pressed", value === activeValue ? "true" : "false");
    button.addEventListener("click", function () {
      state[group] = value;
      render();
    });
    return button;
  }

  function renderChips() {
    elements.typeFilters.replaceChildren();
    typeLabels.forEach(function (item) {
      elements.typeFilters.appendChild(makeButton(item.label, item.value, "type", state.type));
    });

    elements.cuisineFilters.replaceChildren();
    elements.cuisineFilters.appendChild(makeButton("All Cuisines", "all", "cuisine", state.cuisine));
    cuisineFilterValues.filter(function (cuisine) {
      return places.some(function (place) {
        return place.cuisine === cuisine;
      });
    }).forEach(function (cuisine) {
      elements.cuisineFilters.appendChild(makeButton(formatCuisine(cuisine), cuisine, "cuisine", state.cuisine));
    });

    elements.areaFilters.replaceChildren();
    elements.areaFilters.appendChild(makeButton("All Areas", "all", "area", state.area));
    areasByCount().forEach(function (area) {
      elements.areaFilters.appendChild(makeButton(area, area, "area", state.area));
    });
  }

  function placeMatchesSearch(place) {
    if (!state.search) {
      return true;
    }

    var haystack = [
      place.name,
      place.cuisine,
      place.area,
      place.note
    ].map(normalizeText).join(" ").toLowerCase();

    return haystack.indexOf(state.search) !== -1;
  }

  function placeMatchesType(place) {
    if (state.type === "all") {
      return true;
    }

    if (state.type === "top-picks") {
      return place.topPick === true;
    }

    return place.type === state.type;
  }

  function getFilteredPlaces() {
    return places.filter(function (place) {
      return placeMatchesSearch(place) &&
        placeMatchesType(place) &&
        (state.cuisine === "all" || place.cuisine === state.cuisine) &&
        (state.area === "all" || place.area === state.area);
    });
  }

  function createCard(place) {
    var card = document.createElement("button");
    card.className = "place-card";
    card.type = "button";
    card.addEventListener("click", function () {
      window.open(place.googleMapsUrl, "_blank", "noopener,noreferrer");
    });

    var top = document.createElement("div");
    top.className = "card-top";

    var meta = document.createElement("div");
    meta.className = "meta";
    meta.textContent = [formatMeta(place), normalizeText(place.area)].filter(Boolean).join(" / ");
    top.appendChild(meta);

    if (place.topPick) {
      var badge = document.createElement("span");
      badge.className = "top-pick";
      badge.textContent = "Top Pick";
      top.appendChild(badge);
    }

    var title = document.createElement("h2");
    title.textContent = place.name;

    var details = document.createElement("div");
    details.className = "card-details";

    var rating = formatRating(place);
    if (rating) {
      var ratingEl = document.createElement("span");
      ratingEl.className = "rating";
      ratingEl.textContent = "★ " + rating;
      details.appendChild(ratingEl);
    }

    var body = document.createElement("div");
    body.appendChild(top);
    body.appendChild(title);
    if (details.childNodes.length) {
      body.appendChild(details);
    }

    if (place.note) {
      var note = document.createElement("p");
      note.className = "note";
      note.textContent = place.note;
      body.appendChild(note);
    }

    card.appendChild(body);
    return card;
  }

  function createTopPickCard(place) {
    var card = document.createElement("button");
    card.className = "top-pick-card";
    card.type = "button";
    card.addEventListener("click", function () {
      window.open(place.googleMapsUrl, "_blank", "noopener,noreferrer");
    });

    var label = document.createElement("div");
    label.className = "meta";
    label.textContent = [formatCuisine(place.cuisine), place.area].filter(Boolean).join(" / ");

    var title = document.createElement("h3");
    title.textContent = place.name;

    card.appendChild(label);
    card.appendChild(title);

    var rating = formatRating(place);
    if (rating) {
      var ratingEl = document.createElement("p");
      ratingEl.className = "rating";
      ratingEl.textContent = rating;
      card.appendChild(ratingEl);
    }

    return card;
  }

  function renderTopPicks() {
    if (!elements.topPickRail) {
      return;
    }

    var topPickRestaurants = places.filter(function (place) {
      return place.topPick === true && place.type === "restaurant";
    }).reverse();

    elements.topPickRail.replaceChildren();
    topPickRestaurants.forEach(function (place) {
      elements.topPickRail.appendChild(createTopPickCard(place));
    });
  }

  function renderCards(filteredPlaces) {
    elements.placeGrid.replaceChildren();

    filteredPlaces.forEach(function (place) {
      elements.placeGrid.appendChild(createCard(place));
    });

    elements.emptyState.hidden = filteredPlaces.length !== 0;
  }

  function renderStats() {
    var categories = uniqueValues("type").length;
    var topPicks = places.filter(function (place) {
      return place.topPick === true;
    }).length;

    elements.totalPlaces.textContent = places.length;
    elements.categoryCount.textContent = categories;
    elements.topPickCount.textContent = topPicks;
  }

  function render() {
    renderChips();
    var filteredPlaces = getFilteredPlaces();
    elements.resultCount.textContent = filteredPlaces.length + " of " + places.length + " places";
    renderCards(filteredPlaces);
  }

  elements.searchInput.addEventListener("input", function (event) {
    state.search = event.target.value.trim().toLowerCase();
    render();
  });

  renderStats();
  renderTopPicks();
  render();
}());
