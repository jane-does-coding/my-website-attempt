/** A place along the museum: [so many --u, so many --l]. */
export type At = [u: number, l: number];

export const art = (name: string) => `url(/art/${name}.webp)`;

export const u = (n: number) => `calc(var(--u) * ${n})`;
export const at = ([a, l]: At) => `calc(var(--u) * ${a} + var(--l) * ${l})`;
export const plus = ([a, l]: At, du: number, dl = 0): At => [a + du, l + dl];
