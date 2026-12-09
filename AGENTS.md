# AGENTS.md

## Project Overview

This is a SvelteKit project built on Svelte 5 and strict TypeScript.

A MUST is mandatory. A SHOULD is the default and requires a concrete readability, maintenance, correctness, or performance justification when an exception is used. A MAY is permitted but not required.

## Commands

- `npm run test` starts Vitest in watch mode in an interactive terminal, so pass `--run` for a single pass.

### Validation Loop

Changes MUST pass all of the following checks before completion:

- [ ] `npm run fmt`
- [ ] `npm run lint`
- [ ] `npm run check`
- [ ] `npm run test -- --run`
- [ ] `npm run build`

## Writing

### Line Wrapping

Never hard-wrap a running sentence to honor a line length limit. Use cohesive paragraphs for prose, including Markdown, documentation files, commit descriptions, and harness output, and keep each paragraph on one line. For code comments, prefer one complete sentence per line and group related sentences in the same comment block.

### Code Grammar

- Use active voice.
- Be concise.
- Never leave a code comment that refers to a previous buggy state.
- Remove comments that merely restate nearby code; retain comments that explain contracts, invariants, decisions, or non-obvious behavior.

### Writing Guidelines

- All Markdown heading levels MUST use Title Case in Chicago/AP style. Headings MUST NOT contain ordering numbers.
- Authored documentation and comments SHOULD use ASCII characters for portable rendering and MUST NOT use the Unicode em dash. Sentences needing emphasis or interruption MUST use commas, colons, semicolons, parentheses, or be rewritten. Literal non-ASCII data MAY be retained when necessary to document or test its handling.

## UI and Styling

### Modern Svelte and SvelteKit

- Prefer `{@attach}` attachments over `use:` actions for DOM element lifecycle hooks.
- Conditional and composed `class` attributes SHOULD use `class={[...]}` arrays or objects rather than string interpolation.
- Values computed from state MUST use `$derived`. `$effect` is reserved for synchronizing with external systems such as DOM APIs, timers, and storage, and MUST NOT copy one piece of state into another.
- `$props()` MUST be typed with an explicit props type. `$bindable` SHOULD be used only when both parent and child write the value; otherwise pass a callback prop so data flows in one direction.

### Component Layout and Styling

- Shared single-file components MUST live as flat `src/lib/components/<name>.svelte` files. Use a subdirectory `src/lib/components/<name>/` with an `index.ts` barrel only when a component has private sub-components, helper modules, or unit tests. Components used by a single route MAY live next to that route under `src/routes/`.
- Components SHOULD render markup and wire events. Data transformation, validation, and formatting SHOULD live in plain `.ts` modules under `src/lib/` so they can be tested without a DOM.
- Page and component layout MUST use Flexbox or CSS Grid rather than `absolute` or `translate` utilities (`translate-x`, `translate-y`, `translate-[...]`). Positioned UI layers such as overlays, badges, tooltips, popovers, and focus rings MAY use `absolute` or `translate` with a short comment noting why positioning is needed.

### Accessibility

- Prefer semantic HTML elements (`<button>`, `<label>`, `<fieldset>`, `<main>`, `<nav>`, `<section>`) before reaching for ARIA; add ARIA attributes only when native HTML cannot express the control.
- Every form input MUST have an accessible name via a `<label>` or `aria-label`, and every interactive element MUST be operable with a keyboard alone, keep a visible `:focus-visible` indicator, and maintain readable contrast against its background.

## Dependencies

- Prefer standard Web, TypeScript, Svelte, and SvelteKit APIs over third-party packages.
- Adding any new dependency requires a concrete justification covering bundle size, maintenance health, runtime compatibility, and why platform APIs do not already cover the need.

## TypeScript Style Guide

### Modules and File Layout

- Directory names MUST use kebab-case. A module with more than one file MUST be a directory with an `index.ts` barrel that defines its public surface, and unit tests MUST sit next to the file they cover.
- Source files SHOULD remain below 300 lines with a single clear responsibility; test files are exempt.
- A leaf file with a primary export MUST be named after that export; leaf files without a primary abstraction MAY use a descriptive responsibility name.
- Barrels MUST contain only re-exports, except for small wiring code when separating it would hurt clarity. Re-export a `.svelte` component by name only when a multi-file component folder defines an `index.ts` barrel.
- External callers MUST import multi-file modules through their `#lib/*` barrel rather than reaching into private leaf files or package internals; single-file modules and flat components are imported directly through `#lib/*`. Siblings inside a multi-file module MUST use relative imports. Static assets MAY be imported by path.

### Naming

- Names MUST use `camelCase` for functions and variables, `PascalCase` for types, interfaces, and components, and `SCREAMING_SNAKE_CASE` for module-level constants holding fixed domain data or limits.
- Zod schemas MUST be named `fooSchema`, with types derived as `type Foo = z.infer<typeof fooSchema>` so validation and types cannot drift apart.
- Function names MUST state their contract: `toFoo()` converts a representation, `fromFoo()` builds from another representation, `createFoo()` builds from parts, `parseFoo()` validates unknown input and throws, `safeParseFoo()` returns a result without throwing, and `isFoo()`, `hasFoo()`, or `canFoo()` return booleans.
- Generic parameter names MUST be short and descriptive (`T` when obvious). Names MUST NOT use unfamiliar or letter-dropping abbreviations.

### Mutability and Copying

- Parameters a function does not mutate SHOULD be typed as `readonly T[]`, `Readonly<T>`, or `ReadonlyMap<K, V>`, and functions MUST return new values rather than mutating values they do not own (local mutation of freshly created values is fine).
- Copies through spread, `structuredClone`, or `$state.snapshot` MUST represent a needed copy rather than a defensive habit. Pass reactive `$state` through `$state.snapshot` before cloning, serializing, or posting it, because Svelte state is a proxy.
- Prefer state owned by one component and passed down through props over shared mutable module `$state` or context unless prop threading is unreasonably complex. Module-level mutable state is shared across every SSR request and MUST NOT hold per-user data.

### Pure Functions

- Domain calculations, validation, formatting, and policy decisions SHOULD use pure functions that return computed values, typed results, or decisions for the caller to execute.
- Pure functions MUST depend only on explicit inputs and MUST NOT perform I/O, log, touch the DOM or browser globals, mutate caller-visible state, or read mutable module state.
- Orchestration code, such as components, load functions, and effect modules, SHOULD handle network access, storage, downloads, logging, and state commits around pure domain logic while preserving required ordering and cancellation.

### Function Inputs and Outputs

- Return arrays when callers need an owned collection, or generators when a sequence is large, lazy, or unbounded. Reusable utilities that only iterate their input SHOULD accept `Iterable<T>`; application code MAY accept `readonly T[]` when simpler.
- Application APIs SHOULD accept one concrete input type rather than normalizing unions internally, and SHOULD use a string literal union or an options object instead of a positional boolean whose purpose is not obvious at the call site.
- Simple absence whose cause needs no explanation MUST use `undefined`. Expected recoverable failures MUST return the shared `Result<T, E>` type from `#lib/result` (`{ ok: true; value: T } | { ok: false; error: E }`) or a Zod `safeParse` result rather than ad-hoc result shapes.
- Add typed fields on an `Error` subclass when callers distinguish error kinds. Reserve `throw` for bugs, violated invariants, and documented catch boundaries, never expected user input or I/O failures, and narrow uncertain values with control flow, type guards, or Zod (or throw an `Error` explaining the violated invariant).

### Domain Values and Strong Types

- Code MUST NOT use unexplained numeric or string literals for domain values. Use `as const` tuples with `z.enum` for choices and states, named constants for defaults and limits, and types derived from them. Obvious arithmetic, indexes, syntax, and Tailwind classes MAY remain literals.
- Lookup tables keyed by a union MUST be typed as `Record<Union, T>` so adding a variant fails to compile until every table handles it.
- Use `undefined`, `null` (when a wire format requires an explicit empty value), or discriminated unions instead of magic sentinels such as `-1`, `""`, or `NaN`, and prefer platform types (`URL`, `Date`, `Map`) over thin wrappers.
- Model alternatives as discriminated unions rather than objects with optional fields that are only valid in certain combinations.
- Parse external inputs with Zod at boundaries (URL parameters, `localStorage`, form input, file imports, `fetch` responses), operate on the typed value internally without revalidating, and serialize at output boundaries.

### Types and Abstractions

- Prefer branded types (`z.string().brand<...>()`) when a value has validation or semantics that callers must not bypass; plain type aliases MAY name unions and derived types.
- Prefer named object properties over tuples for return values and grouped data, except very local `[key, value]` entries.
- Use interfaces only for multiple implementations, dependency boundaries, or generic contracts, and classes only for stateful resources or reactive `$state` containers.
- Use `satisfies` on object literals that must conform to a type while keeping literal inference, and resolve options defaults in one place via a defaults constant or destructuring defaults.

### Async Code and Side Effects

- Comment any `void`-discarded promise with the reason it is safe to ignore, and catch errors only where they can be handled, reported to the user, or rethrown with context.
- Long-running or supersedable async work SHOULD accept an `AbortSignal`.
- Modules MUST NOT run side effects at import time because SvelteKit evaluates modules during SSR and prerendering; keep browser-only work inside `$effect`, event handlers, or a `browser` check from `$app/environment`.
- Prefer plain functions, types, and modules over code generation, and never hand-edit generated files.

### Documentation

- Document exported code with `/** */` JSDoc when its intent, rationale, or edge cases are not obvious from the name and signature; use `//` for implementation comments and TODOs.
- Do not restate TypeScript types in JSDoc; use `@param` and `@returns` only to explain meaning or constraints, and `@throws` when malformed input throws.
- Start a module with a file-level comment when its contract is not obvious from its path.

### Escape Hatches

- Scope any unavoidable `@ts-expect-error` or `oxlint-disable-next-line` to a single line with a reason, and isolate necessary type escape hatches behind a small typed helper with a soundness comment.
- `{@html}` MUST only render markup the code generated or sanitized, never raw user input.

### Implementation Clarity

- Prefer `if` or early return over `switch` when handling only selected union members.
- Replace long `.map().filter().reduce()` chains with `for...of` loops when clearer, and assign any chain to a named variable before a `for` loop header.
- Include context explaining the violated contract or relevant values in thrown error messages and test assertions rather than repeating the condition.

### Testing

- Pure functions MUST have unit tests in Vitest, using `it.each` tables to cover input and output variations cleanly.
- Test multi-file modules through their public `#lib/*` barrel rather than importing private leaf files directly.
- Tests MUST NOT depend on the current time, randomness, or the network; pass fixed values into the code under test instead.
