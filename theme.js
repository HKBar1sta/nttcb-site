// The Black / Add milk switch. Loaded in the head, so a page never flashes in the other theme first.
(function () {
  "use strict";
  const KEY = "theme";
  const root = document.documentElement;
  const GROUND = { black: "#1C1A17", milk: "#F1E8D6" };

  function saved() {
    try {
      return localStorage.getItem(KEY) === "milk" ? "milk" : "black";
    } catch (error) {
      return root.dataset.theme || "black"; // storage is blocked: the switch still works, for this page only
    }
  }

  function apply(theme) {
    root.dataset.theme = theme;
    const bar = document.querySelector('meta[name="theme-color"]');
    if (bar) bar.content = GROUND[theme];
    for (const button of document.querySelectorAll("[data-theme-choice]")) {
      button.setAttribute("aria-pressed", String(button.dataset.themeChoice === theme));
    }
  }

  function choose(theme) {
    apply(theme);
    try {
      localStorage.setItem(KEY, theme);
    } catch (error) {
      // storage is blocked: the choice lasts until the next page
    }
  }

  apply(saved());

  document.addEventListener("DOMContentLoaded", function () {
    const area = document.querySelector(".theme");
    if (!area) return;
    area.hidden = false;
    for (const button of area.querySelectorAll("[data-theme-choice]")) {
      button.addEventListener("click", function () { choose(button.dataset.themeChoice); });
    }
    apply(root.dataset.theme);
  });

  // A page brought back by the Back button keeps its old theme unless it is told again.
  window.addEventListener("pageshow", function (event) {
    if (event.persisted) apply(saved());
  });
})();
