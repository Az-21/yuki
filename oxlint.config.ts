import { defineConfig } from "oxlint";

export default defineConfig({
  plugins: ["eslint", "typescript", "unicorn", "oxc", "import", "promise", "vitest"],
  ignorePatterns: ["build/**"],
  options: {
    typeAware: true,
    denyWarnings: true,
    reportUnusedDisableDirectives: "error",
  },
  categories: {
    correctness: "error",
    suspicious: "error",
  },
  rules: {
    // Escape hatches.
    "typescript/no-explicit-any": "error",
    "typescript/no-non-null-assertion": "error",
    "typescript/no-unsafe-type-assertion": "error",
    "typescript/no-unnecessary-type-assertion": "error",
    "typescript/ban-ts-comment": ["error", { "ts-expect-error": "allow-with-description", "ts-ignore": true }],
    "unicorn/no-abusive-eslint-disable": "error",
    "typescript/no-unsafe-argument": "error",
    "typescript/no-unsafe-assignment": "error",
    "typescript/no-unsafe-call": "error",
    "typescript/no-unsafe-member-access": "error",
    "typescript/no-unsafe-return": "error",

    // Modules, files, imports, and exports.
    "unicorn/filename-case": ["error", { case: "kebabCase" }],
    "oxc/no-barrel-file": ["error", { threshold: 0 }],
    "unicorn/prefer-export-from": "error",
    "typescript/consistent-type-exports": "error",
    "typescript/consistent-type-imports": "error",
    "typescript/no-import-type-side-effects": "error",
    "typescript/explicit-module-boundary-types": "error",
    "import/no-default-export": "error",
    "import/no-mutable-exports": "error",
    "import/no-duplicates": "error",
    "import/no-cycle": "error",
    "import/no-nodejs-modules": "error",
    "import/no-unassigned-import": ["error", { allow: ["**/*.css"] }],
    "eslint/no-restricted-imports": [
      "error",
      {
        paths: [
          { name: "svelte/store", message: "Use Svelte 5 runes instead of svelte/store." },
          { name: "svelte/legacy", message: "Use Svelte 5 runes instead of svelte/legacy." },
          { name: "$app/stores", message: "Use $app/state instead of $app/stores." },
          {
            name: "svelte",
            importNames: ["createEventDispatcher"],
            message: "Use callback props instead of createEventDispatcher.",
          },
        ],
      },
    ],

    // Errors and async code.
    "typescript/only-throw-error": "error",
    "eslint/preserve-caught-error": "error",
    "unicorn/custom-error-definition": "error",
    "unicorn/error-message": "error",
    "unicorn/throw-new-error": "error",
    "typescript/prefer-promise-reject-errors": "error",
    "typescript/use-unknown-in-catch-callback-variable": "error",
    "typescript/no-floating-promises": "error",
    "typescript/no-misused-promises": "error",
    "typescript/await-thenable": "error",
    "promise/prefer-await-to-then": "error",
    "eslint/no-empty": "error",

    // Types, mutability, and clarity.
    "typescript/no-extraneous-class": "error",
    "unicorn/no-static-only-class": "error",
    "typescript/no-wrapper-object-types": "error",
    "eslint/no-new-wrappers": "error",
    "typescript/prefer-as-const": "error",
    "typescript/prefer-reduce-type-parameter": "error",
    "typescript/switch-exhaustiveness-check": "error",
    "typescript/prefer-for-of": "error",
    "unicorn/no-array-for-each": "error",
    "unicorn/no-array-sort": "error",
    "unicorn/no-array-reverse": "error",
    "unicorn/prefer-structured-clone": "error",
    "eslint/prefer-template": "error",
    "eslint/prefer-const": "error",
    "eslint/no-var": "error",
    "eslint/eqeqeq": "error",
    "eslint/no-param-reassign": ["error", { props: true }],

    // Testing.
    "vitest/consistent-test-filename": ["error", { pattern: ".*\\.test\\.ts$" }],
    "vitest/consistent-test-it": ["error", { fn: "it" }],
    "vitest/prefer-each": "error",
  },
  overrides: [
    {
      // Tests run in Vitest on Node, may assert freely, and are not a public API.
      files: ["**/*.test.ts"],
      rules: {
        "import/no-nodejs-modules": "off",
        "typescript/no-non-null-assertion": "off",
        "typescript/no-unsafe-type-assertion": "off",
        "typescript/explicit-module-boundary-types": "off",
      },
    },
    {
      // Ambient declarations require `export {}` to mark the file as a module.
      files: ["**/*.d.ts"],
      rules: {
        "unicorn/require-module-specifiers": "off",
      },
    },
    {
      // SvelteKit scaffolds an empty `#lib` root entry until shared top-level exports are added.
      files: ["src/lib/index.ts"],
      rules: {
        "unicorn/no-empty-file": "off",
      },
    },
    {
      // Tool configuration files run on Node and must default export their config.
      files: ["*.config.ts"],
      rules: {
        "import/no-default-export": "off",
        "import/no-nodejs-modules": "off",
      },
    },
  ],
});
