const initializeVariant = () => {
  const phonosell = window.Phonosell;
  const title = document.getElementById("variantTitle");
  const breadcrumb = document.getElementById("variantBreadcrumb");
  const deviceName = document.getElementById("variantDeviceName");
  const storageOptions = document.getElementById("variantStorageOptions");
  const priceValue = document.getElementById("variantPrice");
  const sellButton = document.getElementById("variantSell");
  const errorMessage = document.getElementById("variantError");
  const deviceImage = document.querySelector(".variant-device-image");

  if (
    !phonosell ||
    !title ||
    !breadcrumb ||
    !deviceName ||
    !storageOptions ||
    !priceValue ||
    !sellButton ||
    !errorMessage
  ) {
    throw new Error("Variant page is missing required quote elements.");
  }

  const modelEntries = Object.entries(phonosell.DATA.Smartphone.models);
  const modelParam =
    new URLSearchParams(window.location.search).get("model") ?? "iphone-11";
  const normalize = (value) =>
    value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const modelAliases = {
    "iphone-16-plus": "iPhone 16",
    "iphone-15-plus": "iPhone 15",
  };
  const resolvedParam =
    modelAliases[normalize(modelParam)] ?? modelParam;
  const displayName =
    normalize(modelParam).endsWith("-plus") &&
    (normalize(modelParam) === "iphone-16-plus" ||
      normalize(modelParam) === "iphone-15-plus")
      ? modelParam
          .split("-")
          .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
          .join(" ")
      : null;
  const model =
    modelEntries.find(([name]) => name === resolvedParam)?.[0] ??
    modelEntries.find(
      ([name]) => normalize(name) === normalize(resolvedParam)
    )?.[0];
  const visibleModelName =
    displayName?.replace(/\bIphone\b/g, "iPhone") ?? model;

  let selectedStorage;

  const formatStorage = (storage) => {
    if (storage === 0) return "Standard";
    if (storage === 1024) return "1 TB";
    return `${storage} GB`;
  };

  const renderPrice = () => {
    const modelData = phonosell.DATA.Smartphone.models[model];
    const index = modelData.st.indexOf(selectedStorage);
    const estimate = Math.round(
      (modelData.base * (1 + 0.08 * Math.max(index, 0))) / 10
    ) * 10;

    priceValue.textContent = phonosell.money(estimate);
    return estimate;
  };

  const selectStorage = (storage, selectedButton) => {
    selectedStorage = storage;
    storageOptions
      .querySelectorAll(".variant-storage-option")
      .forEach((button) => {
        const selected = button === selectedButton;
        button.setAttribute("aria-checked", String(selected));
        button.tabIndex = selected ? 0 : -1;
      });
    renderPrice();
  };

  const showError = (message) => {
    title.textContent = "Choose your iPhone variant";
    deviceName.textContent = "Model unavailable";
    breadcrumb.textContent = "Variant unavailable";
    priceValue.textContent = "₹—";
    errorMessage.textContent = message;
    errorMessage.hidden = false;
    sellButton.disabled = true;
    storageOptions.hidden = true;
    if (deviceImage) deviceImage.hidden = true;
  };

  if (!model) {
    showError(
      "We couldn't match this iPhone model to an available quote. Please return to the Apple model list and choose another device."
    );
    return;
  }

  const modelData = phonosell.DATA.Smartphone.models[model];
  title.textContent = visibleModelName;
  document.title = `Sell Your ${visibleModelName} | PhonoSell`;
  breadcrumb.textContent = visibleModelName;
  deviceName.textContent = visibleModelName;
  sellButton.disabled = false;

  modelData.st.forEach((storage, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "variant-storage-option";
    button.setAttribute("role", "radio");
    button.setAttribute("aria-checked", "false");
    button.tabIndex = -1;

    const capacity = document.createElement("span");
    capacity.className = "variant-storage-size";
    capacity.textContent = formatStorage(storage);

    const check = document.createElement("span");
    check.className = "variant-storage-check";
    check.setAttribute("aria-hidden", "true");
    check.textContent = "✓";

    button.append(capacity, check);
    button.addEventListener("click", () => selectStorage(storage, button));
    button.addEventListener("keydown", (event) => {
      if (
        event.key !== "ArrowLeft" &&
        event.key !== "ArrowRight" &&
        event.key !== "ArrowUp" &&
        event.key !== "ArrowDown" &&
        event.key !== "Home" &&
        event.key !== "End"
      ) {
        return;
      }
      event.preventDefault();
      const buttons = [...storageOptions.querySelectorAll("button")];
      let nextIndex = index;
      if (event.key === "ArrowRight" || event.key === "ArrowDown") {
        nextIndex = (index + 1) % buttons.length;
      } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        nextIndex = (index - 1 + buttons.length) % buttons.length;
      } else if (event.key === "Home") {
        nextIndex = 0;
      } else if (event.key === "End") {
        nextIndex = buttons.length - 1;
      }
      buttons[nextIndex].focus();
      buttons[nextIndex].click();
    });
    storageOptions.append(button);
  });

  const firstOption = storageOptions.querySelector(".variant-storage-option");
  if (firstOption) selectStorage(modelData.st[0], firstOption);

  sellButton.addEventListener("click", () => {
    const estimate = renderPrice();
    phonosell.toast(
      `Pickup request started for ${visibleModelName} at ${phonosell.money(estimate)}`
    );
  });

  phonosell.selectQuote = (category, requestedModel) => {
    const supportedModel =
      category === "Smartphone" &&
      phonosell.DATA.Smartphone.models[requestedModel] &&
      requestedModel.startsWith("iPhone ");
    if (!supportedModel) {
      window.location.href = `index.html?category=${encodeURIComponent(category)}&model=${encodeURIComponent(requestedModel)}#quote`;
      return;
    }

    const params = new URLSearchParams(window.location.search);
    params.set("category", "mobile");
    params.set("brand", "apple");
    params.set("model", normalize(requestedModel));
    window.history.replaceState(null, "", `${window.location.pathname}?${params}`);
    window.location.reload();
  };
};

if (window.phonosellComponentsReady) {
  initializeVariant();
} else {
  window.addEventListener("phonosell:components-ready", initializeVariant, {
    once: true,
  });
}
