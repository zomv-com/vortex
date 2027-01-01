"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  DEFAULT_THEME_MODE,
  DEFAULT_THEME_PRESET,
  DEFAULT_THEME_FONT,
  THEME_FONTS,
  THEME_MODES,
  THEME_PRESETS,
  PAGE_LAYOUTS, NAVBAR_BEHAVIORS, SIDEBAR_STYLES, SIDEBAR_COLLAPSE_MODES,
  DEFAULT_PAGE_LAYOUT, DEFAULT_NAVBAR_BEHAVIOR, DEFAULT_SIDEBAR_STYLE, DEFAULT_SIDEBAR_COLLAPSE_MODE,
  THEME_STORAGE_KEY,
  type ThemeMode,
  type ThemePreset,
  type ThemeFont, type PageLayout, type NavbarBehavior, type SidebarStyle, type SidebarCollapseMode,
  type ThemeSettings,
} from "./config";

type ThemeContextValue = ThemeSettings & {
  setMode: (mode: ThemeMode) => void;
  setPreset: (preset: ThemePreset) => void;
  setFont: (font: ThemeFont) => void;
  setPageLayout: (value: PageLayout) => void;
  setNavbarBehavior: (value: NavbarBehavior) => void;
  setSidebarStyle: (value: SidebarStyle) => void;
  setSidebarCollapseMode: (value: SidebarCollapseMode) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

const DEFAULT_SETTINGS: ThemeSettings = {
  mode: DEFAULT_THEME_MODE,
  preset: DEFAULT_THEME_PRESET,
  font: DEFAULT_THEME_FONT,
  pageLayout: DEFAULT_PAGE_LAYOUT,
  navbarBehavior: DEFAULT_NAVBAR_BEHAVIOR,
  sidebarStyle: DEFAULT_SIDEBAR_STYLE,
  sidebarCollapseMode: DEFAULT_SIDEBAR_COLLAPSE_MODE,
};

const listeners = new Set<() => void>();
let currentSettings = DEFAULT_SETTINGS;

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  return currentSettings;
}

function getServerSnapshot() {
  return DEFAULT_SETTINGS;
}

function notify() {
  listeners.forEach((listener) => listener());
}

function applyTheme(settings: ThemeSettings) {
  const root = document.documentElement;
  const dark =
    settings.mode === "dark" ||
    (settings.mode === "system" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches);

  root.classList.toggle("dark", dark);
  root.style.colorScheme = dark ? "dark" : "light";
  root.setAttribute("data-theme-mode", settings.mode);
  root.setAttribute("data-theme-preset", settings.preset);
  root.setAttribute("data-font", settings.font);
  root.setAttribute("data-page-layout", settings.pageLayout);
  root.setAttribute("data-navbar-behavior", settings.navbarBehavior);
  root.setAttribute("data-sidebar-style", settings.sidebarStyle);
  root.setAttribute("data-sidebar-collapse", settings.sidebarCollapseMode);
}

function readSettings(): ThemeSettings {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);

    if (saved) {
      const parsed: unknown = JSON.parse(saved);

      if (parsed && typeof parsed === "object") {
        const value = parsed as Record<string, unknown>;

        return {
          mode: THEME_MODES.includes(value.mode as ThemeMode)
            ? (value.mode as ThemeMode)
            : DEFAULT_THEME_MODE,
          preset: THEME_PRESETS.includes(value.preset as ThemePreset)
            ? (value.preset as ThemePreset)
            : DEFAULT_THEME_PRESET,
          font: THEME_FONTS.includes(value.font as ThemeFont) ? value.font as ThemeFont : DEFAULT_THEME_FONT,
          pageLayout: PAGE_LAYOUTS.includes(value.pageLayout as PageLayout) ? value.pageLayout as PageLayout : DEFAULT_PAGE_LAYOUT,
          navbarBehavior: NAVBAR_BEHAVIORS.includes(value.navbarBehavior as NavbarBehavior) ? value.navbarBehavior as NavbarBehavior : DEFAULT_NAVBAR_BEHAVIOR,
          sidebarStyle: SIDEBAR_STYLES.includes(value.sidebarStyle as SidebarStyle) ? value.sidebarStyle as SidebarStyle : DEFAULT_SIDEBAR_STYLE,
          sidebarCollapseMode: SIDEBAR_COLLAPSE_MODES.includes(value.sidebarCollapseMode as SidebarCollapseMode) ? value.sidebarCollapseMode as SidebarCollapseMode : DEFAULT_SIDEBAR_COLLAPSE_MODE,
        };
      }
    }
  } catch {
    // Use defaults when stored settings are invalid.
  }

  return DEFAULT_SETTINGS;
}

function updateSettings(next: ThemeSettings) {
  currentSettings = next;
  applyTheme(next);

  try {
    localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Theme remains active for the current session.
  }

  notify();
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const settings = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  useEffect(() => {
    const initial = readSettings();
    currentSettings = initial;
    applyTheme(initial);
    notify();
  }, []);

  useEffect(() => {
    if (settings.mode !== "system") return;

    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = () => applyTheme(settings);

    media.addEventListener("change", handleChange);
    return () => media.removeEventListener("change", handleChange);
  }, [settings]);

  const setMode = useCallback(
    (mode: ThemeMode) => updateSettings({ ...currentSettings, mode }),
    [],
  );

  const setPreset = useCallback(
    (preset: ThemePreset) =>
      updateSettings({ ...currentSettings, preset }),
    [],
  );

  const setFont = useCallback(
    (font: ThemeFont) => updateSettings({ ...currentSettings, font }),
    [],
  );

  const setPageLayout = useCallback((pageLayout: PageLayout) => updateSettings({ ...currentSettings, pageLayout }), []);
  const setNavbarBehavior = useCallback((navbarBehavior: NavbarBehavior) => updateSettings({ ...currentSettings, navbarBehavior }), []);
  const setSidebarStyle = useCallback((sidebarStyle: SidebarStyle) => updateSettings({ ...currentSettings, sidebarStyle }), []);
  const setSidebarCollapseMode = useCallback((sidebarCollapseMode: SidebarCollapseMode) => updateSettings({ ...currentSettings, sidebarCollapseMode }), []);

  const value = useMemo(
    () => ({ ...settings, setMode, setPreset, setFont, setPageLayout, setNavbarBehavior, setSidebarStyle, setSidebarCollapseMode }),
    [settings, setMode, setPreset, setFont, setPageLayout, setNavbarBehavior, setSidebarStyle, setSidebarCollapseMode],
  );

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }

  return context;
}
