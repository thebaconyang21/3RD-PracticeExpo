/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

// Fixed light theme — no dark mode, by design.
// Chosen for clarity and readability for non-technical, 40+ users.

export const Colors = {
  // Brand
  primary: "#2563EB", // trustworthy blue — buttons, links, active states
  primaryDark: "#1D4ED8", // pressed/hover state for primary buttons

  // Status (always paired with text/icon — never color alone)
  success: "#16A34A", // Paid, Available, Completed
  warning: "#D97706", // Pending, Due Soon
  danger: "#DC2626", // Overdue, Rejected, Delete actions
  info: "#0891B2", // In Progress, general notices

  // Backgrounds
  background: "#F8F9FA", // main screen background (soft, not stark white)
  surface: "#FFFFFF", // cards, inputs, modals
  border: "#E2E8F0", // dividers, card borders

  // Text
  textPrimary: "#1E293B", // main content text
  textSecondary: "#64748B", // labels, captions, helper text
  textOnPrimary: "#FFFFFF", // text on top of primary-colored buttons
  textDisabled: "#94A3B8",
} as const;

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
} as const;

export const Radius = {
  sm: 6,
  md: 10,
  lg: 16,
  full: 999, // pills, circular badges
} as const;

export const Typography = {
  // Slightly larger base sizes than typical mobile defaults —
  // deliberate choice for readability for our target users.
  caption: 13,
  body: 16,
  bodyLarge: 18, // amounts, due dates — things that must not be missed
  subtitle: 20,
  title: 24,
  heading: 28,
} as const;

export const Shadow = {
  card: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2, // Android equivalent of shadow
  },
} as const;
