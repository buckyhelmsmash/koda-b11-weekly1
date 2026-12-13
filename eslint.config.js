import js from "@eslint/js";
import globals from "globals";

export default [
  js.configs.recommended,
  {
    languageOptions: {
      ecmaVersion: 2024,
      sourceType: "module",
      globals: {
        ...globals.node,
      },
    },
    rules: {
      "no-unused-vars": [
        "error",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
          caughtErrorsIgnorePattern: "^_",
        },
      ],
      // Prevent Bugs
      eqeqeq: "error",
      "no-eq-null": "error",
      "no-else-return": "error",
      "no-unneeded-ternary": "error",
      "no-throw-literal": "error",
      "prefer-promise-reject-errors": "error",
      "no-promise-executor-return": "error",
      "no-async-promise-executor": "error",
      "no-template-curly-in-string": "error",
      "no-self-compare": "error",
      "no-unreachable-loop": "error",
      // Async
      "require-atomic-updates": "warn",
      "no-return-await": "error",
      "require-await": "warn",
      "no-useless-catch": "error",
      // Import and Module Hygine
      "no-duplicate-imports": "error",
      // Style
      quotes: ["error", "double", { allowTemplateLiterals: true }],
      semi: "error",
      "comma-dangle": ["error", "always-multiline"],
      "object-shorthand": "warn",
      "prefer-template": "warn",
      "no-var": "error",
      "prefer-const": "warn",
      "arrow-body-style": "warn",
    },
  },
  {
    ignores: ["node_modules/"],
  },
];
