import js from "@eslint/js";
import globals from "globals";
import { defineConfig } from "eslint/config";

export default defineConfig([
  {
    files: ["**/*.{js,mjs,cjs}"],
    ignores: ["eslint.config.mjs"], // ← これを追加！
    "id-length": ["error", { max: 12, min: 1 }],
    plugins: { js },
    extends: ["js/recommended"],
    languageOptions: { globals: globals.browser },
    rules: {
      "no-alert": "error",
      "id-length": ["error", { max: 12 }],
    },
  },
]);
