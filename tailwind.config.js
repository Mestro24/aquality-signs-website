/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        deep: "#061826",
        midnight: "#08243A",
        aqua: "#20D6D2",
        seafoam: "#8FF4E8",
        white: "#F5FBFF",
        muted: "#9CB7C4"
      },
      boxShadow: {
        glow: "0 0 34px rgba(32, 214, 210, 0.24)",
        panel: "0 28px 90px rgba(0, 0, 0, 0.36)",
        card: "0 18px 54px rgba(0, 0, 0, 0.22)"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"]
      }
    }
  },
  plugins: []
};
