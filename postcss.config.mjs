/** @type {import('postcss-load-config').Config} */
const config = {
  plugins: {
    // Perhatikan: Kita pakai package khusus V4
    "@tailwindcss/postcss": {}, 
  },
};

export default config;