// Unified Tailwind Config for all pages
if (typeof tailwind !== 'undefined') {
  tailwind.config = {
    darkMode: "class",
    theme: {
      extend: {
        colors: {
          "primary": "#0d59f2",
          "primary-glow": "#4d4dff",
          "accent-purple": "#8b5cf6",
          "accent-cyan": "#06b6d4",
          "accent": "#00f0ff",
          "background-light": "#f5f6f8",
          "background-dark": "#050a10",
          "surface-dark": "#0a0f1e",
          "card-dark": "#111318",
          "card-border": "#1e293b",
        },
        fontFamily: {
          "display": ["Space Grotesk", "Noto Sans SC", "sans-serif"],
          "sans": ["Noto Sans SC", "Noto Sans", "sans-serif"],
        },
        borderRadius: {
          "DEFAULT": "0.25rem",
          "lg": "0.5rem",
          "xl": "0.75rem",
          "2xl": "1rem",
          "full": "9999px"
        },
      },
    },
  };
}
