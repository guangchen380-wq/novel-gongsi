(function () {
  const dictionaries = window.SITE_I18N || {};
  const supported = ["en", "zh", "ja"];

  function currentLang() {
    const saved = localStorage.getItem("site-lang");
    if (supported.includes(saved)) return saved;
    return "en";
  }

  function applyLanguage(lang) {
    const dict = dictionaries[lang] || dictionaries.en;
    document.documentElement.lang = lang === "zh" ? "zh-CN" : lang;
    document.querySelectorAll("[data-i18n]").forEach(function (node) {
      const key = node.getAttribute("data-i18n");
      if (dict[key]) node.textContent = dict[key];
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (node) {
      const key = node.getAttribute("data-i18n-placeholder");
      if (dict[key]) node.setAttribute("placeholder", dict[key]);
    });
    document.querySelectorAll("[data-lang]").forEach(function (button) {
      button.setAttribute("aria-pressed", button.getAttribute("data-lang") === lang ? "true" : "false");
    });
    const titleKey = document.body.getAttribute("data-title-key");
    if (titleKey && dict[titleKey]) {
      document.title = dict[titleKey] + " | " + dict.brandName;
    }
    localStorage.setItem("site-lang", lang);
  }

  document.querySelectorAll("[data-lang]").forEach(function (button) {
    button.addEventListener("click", function () {
      applyLanguage(button.getAttribute("data-lang"));
    });
  });

  const toggle = document.querySelector(".menu-toggle");
  const links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      links.classList.toggle("open");
    });
  }

  applyLanguage(currentLang());
})();
