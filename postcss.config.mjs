// Tailwind runs as a PostCSS plugin. That works with both webpack (production
// builds) and Turbopack (local dev), in-process, with no worker connections.
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
