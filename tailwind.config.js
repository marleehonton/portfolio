import { colors } from "./src/design-system/tokens/colors";
import { typography } from "./src/design-system/tokens/typography";
import { radii } from "./src/design-system/tokens/radii";

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: typography.fontFamily.display,
        body: typography.fontFamily.body,
        sans: typography.fontFamily.body,
        serif: typography.fontFamily.display
      },
      fontSize: typography.fontSize,
      colors: {
        canvas: colors.canvas,
        surface: colors.surface,
        "surface-border": colors.surfaceBorder,
        divider: colors.divider,
        badge: colors.badge,
        "text-primary": colors.textPrimary,
        "text-secondary": colors.textSecondary,
        "nav-button-bg": colors.navButtonBg,
        "nav-button-border": colors.navButtonBorder,
        "tool-card": colors.toolCard,
        cream: colors.surface,
        ink: colors.textPrimary,
        body: colors.textSecondary,
        muted: colors.textSecondary,
        accent: colors.textSecondary
      },
      borderRadius: {
        badge: radii.badge,
        panel: radii.panel,
        "nav-pill": radii.navPill,
        "tool-tile": radii.toolTile
      },
      maxWidth: {
        content: "96rem"
      },
      boxShadow: {
        tool: "0 2px 10px rgba(0, 0, 0, 0.1)"
      }
    }
  },
  plugins: []
};
