export const THEME_MODES = ["light", "dark", "system"] as const;

export const THEME_PRESETS = [
  "default",
  "brutalist",
  "soft-pop",
  "tangerine",
] as const;

export type ThemeMode = (typeof THEME_MODES)[number];
export type ThemePreset = (typeof THEME_PRESETS)[number];

export const THEME_FONTS = ["geist", "geistMono", "notoArabic", "zain", "inter", "notoSans", "nunitoSans", "figtree", "roboto", "raleway", "dmSans", "publicSans", "outfit", "interTight", "jetBrainsMono", "notoSerif", "robotoSlab", "merriweather", "lora", "playfairDisplay"] as const;
export type ThemeFont = (typeof THEME_FONTS)[number];
export const DEFAULT_THEME_FONT: ThemeFont = "geist";

export const DEFAULT_THEME_MODE: ThemeMode = "system";
export const DEFAULT_THEME_PRESET: ThemePreset = "default";

export const THEME_STORAGE_KEY = "vortex-theme";

export type ThemeSettings = {
  mode: ThemeMode;
  preset: ThemePreset;
  font: ThemeFont;
  pageLayout: PageLayout;
  navbarBehavior: NavbarBehavior;
  sidebarStyle: SidebarStyle;
  sidebarCollapseMode: SidebarCollapseMode;
};

export const PAGE_LAYOUTS = ["centered", "fullWidth"] as const;
export const NAVBAR_BEHAVIORS = ["sticky", "scroll"] as const;
export const SIDEBAR_STYLES = ["inset", "sidebar", "floating"] as const;
export const SIDEBAR_COLLAPSE_MODES = ["icon", "offcanvas"] as const;

export type PageLayout = (typeof PAGE_LAYOUTS)[number];
export type NavbarBehavior = (typeof NAVBAR_BEHAVIORS)[number];
export type SidebarStyle = (typeof SIDEBAR_STYLES)[number];
export type SidebarCollapseMode = (typeof SIDEBAR_COLLAPSE_MODES)[number];

export const DEFAULT_PAGE_LAYOUT: PageLayout = "fullWidth";
export const DEFAULT_NAVBAR_BEHAVIOR: NavbarBehavior = "sticky";
export const DEFAULT_SIDEBAR_STYLE: SidebarStyle = "inset";
export const DEFAULT_SIDEBAR_COLLAPSE_MODE: SidebarCollapseMode = "icon";
