export const COVER_COLORS = [
  "#3C3489",
  "#085041",
  "#633806",
  "#72243E",
  "#0C447C",
  "#27500A",
  "#712B13",
  "#26215C",
  "#854F0B",
  "#444441",
  "#993556",
];

/** @param {string} title */
export function coverColorForTitle(title) {
  if (!title) return COVER_COLORS[0];
  return COVER_COLORS[title.charCodeAt(0) % COVER_COLORS.length];
}
