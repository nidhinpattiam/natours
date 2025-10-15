// eslint.config.mjs
import js from "@eslint/js";
import importPlugin from "eslint-plugin-import";
import nPlugin from "eslint-plugin-n";
import prettierPlugin from "eslint-plugin-prettier";
import globals from "globals";

export default [
  js.configs.recommended,

  {
    // Lint your source files
    files: ["**/*.{js,cjs,mjs}"],
    languageOptions: {
      ecmaVersion: "latest",
      // Your code uses require/module.exports → CommonJS
      sourceType: "commonjs",
      // Enable Node globals like require, module, process, __dirname, console…
      globals: globals.node
    },
    plugins: {
      import: importPlugin,
      n: nPlugin,
      prettier: prettierPlugin
    },
    rules: {
      // Prettier formatting as ESLint errors
      "prettier/prettier": ["error", { singleQuote: true }],

      // Your previous prefs
      "n/no-unsupported-features/es-syntax": "off",
      "n/no-process-exit": "off",
      "spaced-comment": "off",
      "no-console": "warn",                   // change to "off" if you prefer
      quotes: ["error", "single"],
      "consistent-return": "off",
      "func-names": "off",
      "object-shorthand": "off",
      "no-param-reassign": "off",
      "no-return-await": "off",
      "no-underscore-dangle": "off",
      "class-methods-use-this": "off",
      "prefer-destructuring": ["error", { object: true, array: false }],
      "no-unused-vars": ["error", { argsIgnorePattern: "req|res|next|val" }],

      // Import rules (Airbnb-like)
      "import/no-extraneous-dependencies": [
        "error",
        {
          devDependencies: [
            "**/*.test.js",
            "**/*.spec.js",
            "**/test/**",
            "**/tests/**",
            "**/*.config.js",
            "**/*.config.cjs",
            "**/*.config.mjs",
            "**/scripts/**"
          ],
          optionalDependencies: false,
          peerDependencies: false
        }
      ],
      "import/first": "error",
      "import/newline-after-import": "error",
      "import/no-duplicates": "error",
      "import/order": ["warn", { "newlines-between": "always" }]
    }
  },

  // Don’t lint the config file for devDeps
  {
    files: ["eslint.config.*"],
    rules: {
      "import/no-extraneous-dependencies": "off"
    }
  },

  { ignores: ["node_modules/", "dist/", "build/"] }
];