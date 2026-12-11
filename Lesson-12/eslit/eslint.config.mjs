import js from "@eslint/js";
import globals from "globals";
import { defineConfig } from "eslint/config";
import { ESLint } from "eslint";
import stylistic from "@stylistic/eslint-plugin-js";

export default defineConfig([
  { 
    files: ["**/*.{js,mjs,cjs}"],
    ignores: ["node_modules/**", "./esLint.config.mjs"], 
    plugins: { js, '@stylistic': stylistic }, 
    extends: ["js/recommended"], 
    languageOptions: { globals: globals.node },
    rules: { 
       "no-useless-return": "error ",
       "no-shadow": "error",
       '@stylistic/block-spacing': ['error', 'always'],
       '@stylistic/arrow-spacing': 'error',
    }
  }
]);
