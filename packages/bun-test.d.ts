// Ambient types for Bun's built-in test runner. The repo pins no bun-types
// dependency and tsconfig sets "types": [], so the module must be declared
// here for `tsc --noEmit` to typecheck the `*.test.ts` files under packages/.
// Surface limited to what the tests use: describe / it / expect.
declare module "bun:test" {
  export function describe(label: string, body: () => void | Promise<void>): void;
  export function it(label: string, body: () => void | Promise<void>): void;
  export function expect(actual: unknown): Matchers;

  export interface Matchers {
    toBe(expected: unknown): void;
    toEqual(expected: unknown): void;
    toContain(expected: unknown): void;
    toBeTruthy(): void;
    toBeGreaterThan(expected: number): void;
    toThrow(expected?: string): void;
  }
}
