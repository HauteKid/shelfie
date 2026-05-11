/** Три оттенка по кругу: секции 0→1→2→3 получают оранж / голуб / зел / оранж */
export const SHELF_COLORS = [
  {
    bg: "rgba(251, 146, 60, 0.08)",
    border: "rgba(234, 88, 12, 0.07)",
  }, // оранжевый
  {
    bg: "rgba(96, 165, 250, 0.08)",
    border: "rgba(59, 130, 246, 0.07)",
  }, // голубой
  {
    bg: "rgba(74, 222, 128, 0.08)",
    border: "rgba(34, 197, 94, 0.07)",
  }, // зелёный
];

/**
 * @param {{ colorIndex?: number }} props
 */
export function GlassShelf({ colorIndex = 0 }) {
  const c = SHELF_COLORS[colorIndex % SHELF_COLORS.length];

  return (
    <div
      style={{
        position: "relative",
        marginTop: "-46px",
        zIndex: 10,
        padding: "0 8px",
      }}
    >
      <div
        style={{
          height: "56px",
          borderRadius: "8px",
          /* «Стекло» без blur: блик сверху + косой отсвет + цветной тинт; книги видны сквозь слои */
          background: [
            "linear-gradient(180deg, rgba(255,255,255,0.42) 0%, rgba(255,255,255,0.12) 18%, transparent 45%)",
            "linear-gradient(125deg, rgba(255,255,255,0.2) 0%, transparent 40%)",
            c.bg,
          ].join(", "),
          border: "1px solid rgba(255,255,255,0.42)",
          boxShadow: [
            "inset 0 1px 0 rgba(255,255,255,0.55)",
            "inset 0 -1px 0 rgba(0,0,0,0.08)",
            "0 4px 16px rgba(15, 23, 42, 0.09)",
          ].join(", "),
        }}
      />
      <div
        style={{
          height: "10px",
          margin: "0 16px",
          background: "linear-gradient(rgba(0,0,0,0.04), transparent)",
          borderRadius: "0 0 4px 4px",
        }}
      />
    </div>
  );
}
