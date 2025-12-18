// tailwind.config.js

module.exports = {
  content: [
    "./index.html", // This ensures Tailwind is applied to the root index.html
    "./src/**/*.{js,jsx,ts,tsx}", // Scan the src folder for any js, jsx, ts, or tsx files
  ],
  theme: {
    extend: {}, // Customize the default theme here if needed
  },
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
