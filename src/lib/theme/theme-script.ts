import { THEME_STORAGE_KEY } from "./config";

export const themeScript = `
(function () {
  var mode = "system";
  var preset = "default";
  var font = "geist";
  var pageLayout = "fullWidth";
  var navbarBehavior = "sticky";
  var sidebarStyle = "inset";
  var sidebarCollapseMode = "icon";

  try {
    var saved = localStorage.getItem("${THEME_STORAGE_KEY}");
    if (saved) {
      var settings = JSON.parse(saved);

      if (["light", "dark", "system"].includes(settings.mode)) {
        mode = settings.mode;
      }

      if (["default", "brutalist", "soft-pop", "tangerine"].includes(settings.preset)) preset = settings.preset;
      if (["geist", "geistMono", "notoArabic", "zain", "inter", "notoSans", "nunitoSans", "figtree", "roboto", "raleway", "dmSans", "publicSans", "outfit", "interTight", "jetBrainsMono", "notoSerif", "robotoSlab", "merriweather", "lora", "playfairDisplay"].includes(settings.font)) font = settings.font;
      if (["centered", "fullWidth"].includes(settings.pageLayout)) pageLayout = settings.pageLayout;
      if (["sticky", "scroll"].includes(settings.navbarBehavior)) navbarBehavior = settings.navbarBehavior;
      if (["inset", "sidebar", "floating"].includes(settings.sidebarStyle)) sidebarStyle = settings.sidebarStyle;
      if (["icon", "offcanvas"].includes(settings.sidebarCollapseMode)) sidebarCollapseMode = settings.sidebarCollapseMode;
    }
  } catch (_) {}

  var root = document.documentElement;
  var dark = mode === "dark" ||
    (mode === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);

  root.classList.toggle("dark", dark);
  root.style.colorScheme = dark ? "dark" : "light";
  root.setAttribute("data-theme-mode", mode);
  root.setAttribute("data-theme-preset", preset);
  root.setAttribute("data-font", font);
  root.setAttribute("data-page-layout", pageLayout);
  root.setAttribute("data-navbar-behavior", navbarBehavior);
  root.setAttribute("data-sidebar-style", sidebarStyle);
  root.setAttribute("data-sidebar-collapse", sidebarCollapseMode);
})();
`;
