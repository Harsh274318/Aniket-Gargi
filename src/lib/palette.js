/** Colour sets for the jharokha arches: [top, bottom, rim] */
export const PAL = [
  ['#f36b1c', '#f8c21b', '#c98a00'],
  ['#1e9a55', '#f36b1c', '#b8460a'],
  ['#2f6fd6', '#f8c21b', '#c98a00'],
  ['#e0287d', '#2bb24c', '#17803a'],
  ['#ff8a1e', '#d81b60', '#9c0f45'],
];
export const archVars = (k) => {
  const p = PAL[k % 5];
  return { '--t': p[0], '--b': p[1], '--r': p[2] };
};
