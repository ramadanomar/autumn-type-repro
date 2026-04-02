# autumn-js Type Mismatch Repro

Minimal reproduction of a TypeScript type incompatibility between `autumn-js` (SDK types) and `autumn-js/react` (React hook return types).

## The Bug

Types like `Customer` and `Plan` exported from `autumn-js` are **not assignable** to the same-named types returned by `autumn-js/react` hooks (`useCustomer`, `useListPlans`), even though they should be identical.

The root cause: `autumn-js` bundles duplicate `Unrecognized<string>` branded types — one in `dist/sdk/index` and another in `dist/react/customer-*`. Each declares its own `unique symbol` for `__brand`, making them structurally incompatible.

## Reproduce

```bash
pnpm install
npx tsc --noEmit
```

You'll see errors like:

```
src/app/repro.tsx(23,23): error TS2345: Argument of type '...' is not assignable to parameter of type '...'.
  Type 'Unrecognized<string>' is not assignable to type 'Unrecognized<string>'.
  Two different types with this name exist, but they are unrelated.
```

## Environment

- autumn-js: 1.2.3
- TypeScript: 5.x
- Next.js: 16.x
- Node: 22.x

## Repro File

See [`src/app/repro.tsx`](src/app/repro.tsx) — three test cases showing the incompatibility.
