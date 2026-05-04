/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["SF Pro Text", "Inter", "system-ui", "sans-serif"],
        display: ["SF Pro Display", "Inter", "system-ui", "sans-serif"],
        inter: ["Inter", "system-ui", "sans-serif"]
      },
      colors: {
        ink: "#352922",
        muted: "#7d6a63",
        surface: "#f7efe3",
        accent: "#cb6a4b",
        blush: "#ead2b7",
        cocoa: "#4d3b35",
        terracotta: "#b55b45",
        mustard: "#d2a54a",
        teal: "#3f7c7a",
        sage: "#9cae89"
      },
      letterSpacing: {
        tag: "0.28em"
      },
      borderRadius: {
        card: "1.1rem"
      }
    }
  },
  plugins: []
};
