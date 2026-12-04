const initializeModelCatalog = () => {
  const search = document.getElementById("modelSearch");
  const cards = [...document.querySelectorAll(".model-card")];
  const filters = [...document.querySelectorAll(".model-filter")];
  const count = document.getElementById("modelCount");
  const empty = document.getElementById("modelEmpty");
  const clearButton = document.getElementById("modelSearchClear");
  const suggestions = document.getElementById("modelSuggestions");

  if (!cards.length || !filters.length || !count || !empty) {
    return;
  }

  let activeSeries = "all";
  let activeSuggestion = -1;

  const applyFilters = () => {
    const query = search?.value.trim().toLowerCase() || "";
    let visible = 0;

    cards.forEach((card) => {
      const matchesSeries =
        activeSeries === "all" || card.dataset.series === activeSeries;
      const matchesQuery =
        !query || card.dataset.model.toLowerCase().includes(query);
      const show = matchesSeries && matchesQuery;
      card.hidden = !show;
      if (show) visible += 1;
    });

    count.textContent = `${visible} ${visible === 1 ? "model" : "models"}`;
    empty.hidden = visible !== 0;
    if (clearButton) clearButton.hidden = !query;
  };

  const normalizedQuery = (value) =>
    value.toLowerCase().replace(/[\s-]+/g, "");

  const renderSuggestions = () => {
    if (!search || !suggestions) return;

    const query = normalizedQuery(search.value.trim());
    const matchingCards = cards
      .filter(
        (card) =>
          query && normalizedQuery(card.dataset.model).includes(query)
      )
      .slice(0, 6);

    activeSuggestion = -1;
    suggestions.replaceChildren();

    if (!matchingCards.length) {
      suggestions.hidden = true;
      search.setAttribute("aria-expanded", "false");
      return;
    }

    matchingCards.forEach((card, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "model-suggestion";
      button.setAttribute("role", "option");
      button.dataset.index = String(index);

      const modelName = document.createElement("strong");
      modelName.textContent = card.dataset.model;
      const action = document.createElement("span");
      action.textContent = "Check price →";
      button.append(modelName, action);

      button.addEventListener("mousedown", (event) => event.preventDefault());
      button.addEventListener("click", () => {
        window.location.href = card.href;
      });
      suggestions.append(button);
    });

    suggestions.hidden = false;
    search.setAttribute("aria-expanded", "true");
  };

  filters.forEach((button) => {
    button.addEventListener("click", () => {
      activeSeries = button.dataset.filter;
      filters.forEach((item) => item.classList.remove("is-active"));
      button.classList.add("is-active");
      applyFilters();
    });
  });

  if (search) {
    search.addEventListener("input", () => {
      applyFilters();
      renderSuggestions();
    });

    search.addEventListener("keydown", (event) => {
      const suggestionItems = suggestions
        ? [...suggestions.querySelectorAll(".model-suggestion")]
        : [];

      if (event.key === "ArrowDown" && suggestionItems.length) {
        event.preventDefault();
        activeSuggestion = (activeSuggestion + 1) % suggestionItems.length;
      } else if (event.key === "ArrowUp" && suggestionItems.length) {
        event.preventDefault();
        activeSuggestion =
          (activeSuggestion - 1 + suggestionItems.length) %
          suggestionItems.length;
      } else if (event.key === "Enter" && suggestionItems.length) {
        event.preventDefault();
        const selectedIndex = activeSuggestion >= 0 ? activeSuggestion : 0;
        suggestionItems[selectedIndex].click();
        return;
      } else if (event.key === "Escape" && suggestions) {
        suggestions.hidden = true;
        search.setAttribute("aria-expanded", "false");
        return;
      } else {
        return;
      }

      suggestionItems.forEach((item, index) => {
        item.classList.toggle("is-active", index === activeSuggestion);
      });
    });

    clearButton?.addEventListener("click", () => {
      search.value = "";
      applyFilters();
      renderSuggestions();
      search.focus();
    });
  }

  document.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element) || !target.closest(".model-search")) {
      if (suggestions) suggestions.hidden = true;
      search?.setAttribute("aria-expanded", "false");
    }
  });

  const initialQuery = search
    ? new URLSearchParams(location.search).get("q")
    : null;
  if (initialQuery) {
    search.value = initialQuery;
    applyFilters();
    renderSuggestions();
  }
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeModelCatalog, {
    once: true,
  });
} else {
  initializeModelCatalog();
}
